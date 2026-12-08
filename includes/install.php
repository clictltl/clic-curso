<?php
/**
 * Tabela das respostas enviadas ao mural.
 *
 * Suba CLIC_CURSO_DB_VERSION sempre que alterar a tabela: na primeira requisição depois da publicação,
 * o dbDelta ajusta o banco. O dbDelta cria e altera, nunca apaga: remoções precisam de um passo próprio.
 *
 * A tabela não guarda nada que identifique quem enviou: sem usuário, sem IP e sem hora (só a data).
 */

if (!defined('ABSPATH')) {
    exit;
}

define('CLIC_CURSO_DB_VERSION', '1');

function clic_curso_answers_table() {
    global $wpdb;
    return $wpdb->prefix . 'clic_course_answers';
}

function clic_curso_install_tables() {
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';

    // question: ID da pergunta (m1-mural, ver clic_curso_questions). answer: JSON com os campos ({"answer": "..."}).
    // status: new, selected ou not_selected (ver includes/answers.php).
    // Não ponha comentários dentro do SQL: o dbDelta não os entende.
    $table = clic_curso_answers_table();
    dbDelta("CREATE TABLE {$table} (
        id bigint(20) unsigned NOT NULL auto_increment,
        question varchar(20) NOT NULL,
        answer longtext NOT NULL,
        status varchar(20) NOT NULL DEFAULT 'new',
        submitted_on date NOT NULL,
        PRIMARY KEY  (id),
        KEY question_status (question,status),
        KEY status (status)
    ) {$wpdb->get_charset_collate()};");

    update_option('clic_curso_db_version', CLIC_CURSO_DB_VERSION);
}

/** Cria ou atualiza a tabela quando a versão gravada no banco é diferente da do código. */
function clic_curso_maybe_upgrade_db() {
    if (get_option('clic_curso_db_version') === CLIC_CURSO_DB_VERSION) {
        return;
    }
    // Trava: só uma requisição atualiza por vez. Uma trava com mais de 5 min é de uma requisição
    // que morreu no meio e é liberada.
    $lock = (int) get_option('clic_curso_db_upgrading');
    if ($lock && time() - $lock < 300) {
        return;
    }
    if ($lock) {
        delete_option('clic_curso_db_upgrading');
    }
    if (!add_option('clic_curso_db_upgrading', time(), '', 'no')) {
        return;
    }
    clic_curso_install_tables();
    delete_option('clic_curso_db_upgrading');
}
add_action('plugins_loaded', 'clic_curso_maybe_upgrade_db');
