<?php
/**
 * Curadoria das respostas do mural (wp-admin › Curso › Respostas). Só administradores (manage_options).
 *
 * Ações: selecionar (vai para o mural), não selecionar (fica guardada fora do mural), editar o texto
 * (o novo texto substitui o original, sem cópia: a edição serve, por exemplo, para tirar um nome)
 * e remover (apaga de vez).
 */

if (!defined('ABSPATH')) {
    exit;
}

const CLIC_CURSO_ADMIN_PAGE = 'clic-curso-answers';

add_action('admin_menu', function () {
    $new   = clic_curso_count_by_status()['new'];
    $badge = $new
        ? ' <span class="awaiting-mod count-' . $new . '"><span class="pending-count">' . number_format_i18n($new) . '</span></span>'
        : '';
    add_menu_page(
        __('Respostas do curso', 'clic-curso'),
        __('Curso', 'clic-curso') . $badge,
        'manage_options',
        CLIC_CURSO_ADMIN_PAGE,
        'clic_curso_admin_render',
        'dashicons-welcome-learn-more',
        30
    );
    $hook = add_submenu_page(
        CLIC_CURSO_ADMIN_PAGE,
        __('Respostas do curso', 'clic-curso'),
        __('Respostas', 'clic-curso') . $badge,
        'manage_options',
        CLIC_CURSO_ADMIN_PAGE,
        'clic_curso_admin_render'
    );
    add_action('load-' . $hook, 'clic_curso_admin_handle');
});

function clic_curso_admin_url(array $args = []) {
    return add_query_arg($args, admin_url('admin.php?page=' . CLIC_CURSO_ADMIN_PAGE));
}

/** Volta para a lista mantendo os filtros e mostra o aviso. */
function clic_curso_admin_back($message, $count = 0) {
    $keep = [];
    if (in_array($_REQUEST['status'] ?? '', array_merge(CLIC_CURSO_STATUSES, ['all']), true)) {
        $keep['status'] = $_REQUEST['status'];
    }
    if (isset(clic_curso_questions()[$_REQUEST['question'] ?? ''])) {
        $keep['question'] = $_REQUEST['question'];
    }
    if (!empty($_REQUEST['paged'])) {
        $keep['paged'] = absint($_REQUEST['paged']);
    }
    wp_safe_redirect(clic_curso_admin_url($keep + ['done' => $message, 'n' => $count]));
    exit;
}

/** Processa as ações antes de qualquer saída (para poder redirecionar). */
function clic_curso_admin_handle() {
    if (!current_user_can('manage_options')) {
        wp_die(esc_html__('Sem permissão.', 'clic-curso'), 403);
    }

    // Edição
    if (isset($_POST['clic_curso_edit'])) {
        $id = absint($_POST['id'] ?? 0);
        check_admin_referer('clic_curso_edit_' . $id);
        $row = clic_curso_get_answer($id);
        if (!$row) {
            clic_curso_admin_back('missing');
        }
        $answer = clic_curso_clean_answer($row['question'], wp_unslash((array) ($_POST['answer'] ?? [])));
        if (is_wp_error($answer)) {
            wp_safe_redirect(clic_curso_admin_url(['action' => 'edit', 'id' => $id, 'error' => $answer->get_error_code()]));
            exit;
        }
        clic_curso_update_answer($id, $answer);
        clic_curso_admin_back('edited', 1);
    }

    // Ação de uma linha (link) ou em lote (formulário da lista)
    $action = sanitize_key($_REQUEST['action'] ?? '');
    if ($action === '-1' || $action === '') {
        $action = sanitize_key($_REQUEST['action2'] ?? '');
    }
    if (!in_array($action, ['select', 'unselect', 'delete'], true)) {
        return;
    }
    if (isset($_REQUEST['id'])) {
        $ids = [absint($_REQUEST['id'])];
        check_admin_referer('clic_curso_' . $action . '_' . $ids[0]);
    } else {
        check_admin_referer('bulk-answers');
        $ids = array_filter(array_map('absint', (array) ($_REQUEST['ids'] ?? [])));
    }
    if (!$ids) {
        clic_curso_admin_back('none');
    }
    if ($action === 'delete') {
        clic_curso_admin_back('deleted', clic_curso_delete_answers($ids));
    }
    $status = $action === 'select' ? 'selected' : 'not_selected';
    clic_curso_admin_back($status, clic_curso_set_status($ids, $status));
}

function clic_curso_admin_render() {
    if (($_GET['action'] ?? '') === 'edit') {
        clic_curso_admin_render_edit(absint($_GET['id'] ?? 0));
        return;
    }

    require_once CLIC_CURSO_DIR . 'includes/class-answers-table.php';
    $table = new Clic_Curso_Answers_Table();
    $table->prepare_items();

    $messages = [
        'selected'     => __('%d resposta(s) selecionada(s) para o mural.', 'clic-curso'),
        'not_selected' => __('%d resposta(s) marcada(s) como não selecionada(s).', 'clic-curso'),
        'deleted'      => __('%d resposta(s) removida(s).', 'clic-curso'),
        'edited'       => __('Resposta editada.', 'clic-curso'),
        'none'         => __('Nenhuma resposta marcada.', 'clic-curso'),
        'missing'      => __('A resposta não existe mais.', 'clic-curso'),
    ];
    $done = sanitize_key($_GET['done'] ?? '');
    ?>
    <div class="wrap">
        <h1><?php esc_html_e('Respostas do curso', 'clic-curso'); ?></h1>
        <p><?php esc_html_e('Respostas enviadas sem identificação nas telas de fórum do curso. Só as selecionadas aparecem no mural, na tela da pergunta.', 'clic-curso'); ?></p>
        <?php if (isset($messages[$done])) : ?>
            <div class="notice notice-<?php echo in_array($done, ['none', 'missing'], true) ? 'warning' : 'success'; ?> is-dismissible">
                <p><?php echo esc_html(sprintf($messages[$done], absint($_GET['n'] ?? 0))); ?></p>
            </div>
        <?php endif; ?>
        <?php $table->views(); ?>
        <form method="get" id="clic-curso-answers">
            <input type="hidden" name="page" value="<?php echo esc_attr(CLIC_CURSO_ADMIN_PAGE); ?>">
            <?php if (in_array($_GET['status'] ?? '', array_merge(CLIC_CURSO_STATUSES, ['all']), true)) : ?>
                <input type="hidden" name="status" value="<?php echo esc_attr($_GET['status']); ?>">
            <?php endif; ?>
            <?php $table->display(); ?>
        </form>
    </div>
    <script>
    // Remover apaga de vez: confirma antes, no link da linha e na ação em lote.
    (function () {
        var ask = <?php echo wp_json_encode(__('Remover de vez? Não é possível desfazer.', 'clic-curso')); ?>;
        document.querySelectorAll('.clic-curso-delete').forEach(function (link) {
            link.addEventListener('click', function (e) { if (!confirm(ask)) e.preventDefault(); });
        });
        var form = document.getElementById('clic-curso-answers');
        form && form.addEventListener('submit', function (e) {
            var bulk = e.submitter && e.submitter.id === 'doaction2' ? form.querySelector('[name=action2]') : form.querySelector('[name=action]');
            if (bulk && bulk.value === 'delete' && !confirm(ask)) e.preventDefault();
        });
    })();
    </script>
    <?php
}

function clic_curso_admin_render_edit($id) {
    $row = clic_curso_get_answer($id);
    if (!$row) {
        echo '<div class="wrap"><p>' . esc_html__('A resposta não existe mais.', 'clic-curso') . '</p></div>';
        return;
    }
    $errors = [
        'empty_answer'    => __('A resposta não pode ficar vazia.', 'clic-curso'),
        'answer_too_long' => sprintf(__('Cada campo aceita até %d caracteres.', 'clic-curso'), CLIC_CURSO_MAX_CHARS),
    ];
    $error = sanitize_key($_GET['error'] ?? '');
    ?>
    <div class="wrap">
        <h1><?php echo esc_html(sprintf(__('Editar resposta (%s)', 'clic-curso'), clic_curso_question_label($row['question']))); ?></h1>
        <p><?php esc_html_e('O texto editado substitui o enviado; o original não fica guardado. O status não muda.', 'clic-curso'); ?></p>
        <?php if ($error) : ?>
            <div class="notice notice-error"><p><?php echo esc_html($errors[$error] ?? __('Não foi possível salvar.', 'clic-curso')); ?></p></div>
        <?php endif; ?>
        <form method="post" action="<?php echo esc_url(clic_curso_admin_url()); ?>">
            <?php wp_nonce_field('clic_curso_edit_' . $id); ?>
            <input type="hidden" name="id" value="<?php echo esc_attr($id); ?>">
            <table class="form-table" role="presentation">
                <?php foreach ($row['answer'] as $field => $value) : ?>
                    <tr>
                        <th scope="row"><label for="answer-<?php echo esc_attr($field); ?>"><?php echo esc_html(clic_curso_field_label($field)); ?></label></th>
                        <td><textarea class="large-text" rows="<?php echo count($row['answer']) > 1 && $field !== 'artifact' ? 2 : 10; ?>" maxlength="<?php echo esc_attr(CLIC_CURSO_MAX_CHARS); ?>" id="answer-<?php echo esc_attr($field); ?>" name="answer[<?php echo esc_attr($field); ?>]"><?php echo esc_textarea($value); ?></textarea></td>
                    </tr>
                <?php endforeach; ?>
                <tr>
                    <th scope="row"><?php esc_html_e('Status', 'clic-curso'); ?></th>
                    <td><?php echo esc_html(clic_curso_status_label($row['status'])); ?></td>
                </tr>
            </table>
            <p class="submit">
                <button type="submit" name="clic_curso_edit" value="1" class="button button-primary"><?php esc_html_e('Salvar', 'clic-curso'); ?></button>
                <a class="button" href="<?php echo esc_url(clic_curso_admin_url()); ?>"><?php esc_html_e('Cancelar', 'clic-curso'); ?></a>
            </p>
        </form>
    </div>
    <?php
}
