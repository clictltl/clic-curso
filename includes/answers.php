<?php
/**
 * Respostas do mural: perguntas aceitas, status e acesso à tabela.
 * Usado pelas rotas REST (includes/rest.php) e pela curadoria (includes/admin.php).
 *
 * Status:
 * - new: acabou de chegar, ninguém revisou;
 * - selected: aparece no mural;
 * - not_selected: revisada, fica guardada fora do mural.
 * Remover apaga a linha de vez.
 */

if (!defined('ABSPATH')) {
    exit;
}

const CLIC_CURSO_STATUSES    = ['new', 'selected', 'not_selected'];
const CLIC_CURSO_MAX_CHARS   = 2000;
const CLIC_CURSO_MURAL_PAGE  = 20;

/**
 * Perguntas que aceitam envio, com os campos de cada uma (na ordem da tela).
 * Os IDs são permanentes e vêm do data-note das caixas no curso.json ("m3-mural:grade" = pergunta
 * m3-mural, campo grade). Não dependem do código da tela: se a tela for renumerada, nada muda aqui.
 */
function clic_curso_questions() {
    return [
        'm1-mural' => ['answer'],
        'm2-mural' => ['answer'],
        'm3-mural' => ['grade', 'skills', 'artifact'],
        'm4-mural' => ['answer'],
    ];
}

/** Nome da pergunta na curadoria. */
function clic_curso_question_label($question) {
    $labels = [
        'm1-mural' => __('Módulo 1', 'clic-curso'),
        'm2-mural' => __('Módulo 2', 'clic-curso'),
        'm3-mural' => __('Módulo 3', 'clic-curso'),
        'm4-mural' => __('Módulo 4', 'clic-curso'),
    ];
    return $labels[$question] ?? $question;
}

/** Nome de cada campo na curadoria (só aparece quando a tela tem mais de um). */
function clic_curso_field_label($field) {
    $labels = [
        'answer'   => __('Resposta', 'clic-curso'),
        'grade'    => __('Ano escolar', 'clic-curso'),
        'skills'   => __('Habilidades (códigos)', 'clic-curso'),
        'artifact' => __('Artefato', 'clic-curso'),
    ];
    return $labels[$field] ?? $field;
}

function clic_curso_status_label($status) {
    $labels = [
        'new'          => __('Nova', 'clic-curso'),
        'selected'     => __('Selecionada', 'clic-curso'),
        'not_selected' => __('Não selecionada', 'clic-curso'),
    ];
    return $labels[$status] ?? $status;
}

/**
 * Limpa e confere os campos de uma resposta.
 * Devolve o array pronto para gravar ou um WP_Error (campo desconhecido, longo demais ou tudo vazio).
 */
function clic_curso_clean_answer($question, $answer) {
    $fields = clic_curso_questions()[$question] ?? null;
    if (!$fields || !is_array($answer) || array_diff(array_keys($answer), $fields)) {
        return new WP_Error('invalid_answer', 'Invalid answer.', ['status' => 400]);
    }
    $clean = [];
    foreach ($fields as $field) {
        $value = $answer[$field] ?? '';
        if (!is_string($value)) {
            return new WP_Error('invalid_answer', 'Invalid answer.', ['status' => 400]);
        }
        $value = trim(sanitize_textarea_field($value));
        if (mb_strlen($value) > CLIC_CURSO_MAX_CHARS) {
            return new WP_Error('answer_too_long', 'Answer too long.', ['status' => 413]);
        }
        $clean[$field] = $value;
    }
    if (implode('', $clean) === '') {
        return new WP_Error('empty_answer', 'Empty answer.', ['status' => 400]);
    }
    return $clean;
}

function clic_curso_insert_answer($question, array $answer) {
    global $wpdb;
    return (bool) $wpdb->insert(clic_curso_answers_table(), [
        'question'     => $question,
        'answer'       => wp_json_encode($answer, JSON_UNESCAPED_UNICODE),
        'status'       => 'new',
        'submitted_on' => current_time('Y-m-d'),
    ], ['%s', '%s', '%s', '%s']);
}

function clic_curso_get_answer($id) {
    global $wpdb;
    $table = clic_curso_answers_table();
    $row   = $wpdb->get_row($wpdb->prepare("SELECT * FROM {$table} WHERE id = %d", $id), ARRAY_A);
    return $row ? clic_curso_decode_row($row) : null;
}

/** Troca o JSON da coluna answer por um array com todos os campos da pergunta. */
function clic_curso_decode_row(array $row) {
    $answer = json_decode((string) $row['answer'], true);
    $fields = clic_curso_questions()[$row['question']] ?? array_keys((array) $answer);
    $row['answer'] = [];
    foreach ($fields as $field) {
        $row['answer'][$field] = is_array($answer) ? (string) ($answer[$field] ?? '') : '';
    }
    return $row;
}

/** Selecionadas de uma pergunta, da mais nova para a mais antiga. */
function clic_curso_mural($question, $page) {
    global $wpdb;
    $table  = clic_curso_answers_table();
    $total  = (int) $wpdb->get_var($wpdb->prepare(
        "SELECT COUNT(*) FROM {$table} WHERE question = %s AND status = 'selected'", $question
    ));
    $rows   = $wpdb->get_results($wpdb->prepare(
        "SELECT * FROM {$table} WHERE question = %s AND status = 'selected' ORDER BY submitted_on DESC, id DESC LIMIT %d OFFSET %d",
        $question, CLIC_CURSO_MURAL_PAGE, ($page - 1) * CLIC_CURSO_MURAL_PAGE
    ), ARRAY_A);
    return [
        'items' => array_map(function ($row) {
            $row = clic_curso_decode_row($row);
            // Só mês e ano: o mural não mostra o dia.
            return ['answer' => $row['answer'], 'month' => substr($row['submitted_on'], 0, 7)];
        }, $rows),
        'total' => $total,
        'pages' => (int) ceil($total / CLIC_CURSO_MURAL_PAGE),
    ];
}

function clic_curso_set_status(array $ids, $status) {
    global $wpdb;
    if (!$ids || !in_array($status, CLIC_CURSO_STATUSES, true)) {
        return 0;
    }
    $table = clic_curso_answers_table();
    $in    = implode(',', array_fill(0, count($ids), '%d'));
    return (int) $wpdb->query($wpdb->prepare("UPDATE {$table} SET status = %s WHERE id IN ({$in})", $status, ...$ids));
}

function clic_curso_delete_answers(array $ids) {
    global $wpdb;
    if (!$ids) {
        return 0;
    }
    $table = clic_curso_answers_table();
    $in    = implode(',', array_fill(0, count($ids), '%d'));
    return (int) $wpdb->query($wpdb->prepare("DELETE FROM {$table} WHERE id IN ({$in})", ...$ids));
}

function clic_curso_update_answer($id, array $answer) {
    global $wpdb;
    return $wpdb->update(
        clic_curso_answers_table(),
        ['answer' => wp_json_encode($answer, JSON_UNESCAPED_UNICODE)],
        ['id' => $id],
        ['%s'],
        ['%d']
    ) !== false;
}

/** Quantas respostas há em cada status (para os filtros e o contador do menu). */
function clic_curso_count_by_status() {
    global $wpdb;
    $table  = clic_curso_answers_table();
    $counts = array_fill_keys(CLIC_CURSO_STATUSES, 0);
    foreach ((array) $wpdb->get_results("SELECT status, COUNT(*) AS n FROM {$table} GROUP BY status", ARRAY_A) as $row) {
        $counts[$row['status']] = (int) $row['n'];
    }
    return $counts;
}
