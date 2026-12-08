<?php
/**
 * Lista da curadoria (ver includes/admin.php). Abre em "Novas"; "Todas" junta os três status.
 */

if (!defined('ABSPATH')) {
    exit;
}

if (!class_exists('WP_List_Table')) {
    require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

class Clic_Curso_Answers_Table extends WP_List_Table {

    const PER_PAGE = 30;

    public function __construct() {
        parent::__construct(['singular' => 'answer', 'plural' => 'answers', 'ajax' => false]);
    }

    /** Status da aba atual: new (padrão), selected, not_selected ou all. */
    public static function current_status() {
        $status = $_REQUEST['status'] ?? 'new';
        return in_array($status, CLIC_CURSO_STATUSES, true) || $status === 'all' ? $status : 'new';
    }

    public static function current_question() {
        $question = $_REQUEST['question'] ?? '';
        return isset(clic_curso_questions()[$question]) ? $question : '';
    }

    public function get_columns() {
        return [
            'cb'           => '<input type="checkbox">',
            'answer'       => __('Resposta', 'clic-curso'),
            'question'     => __('Pergunta', 'clic-curso'),
            'status'       => __('Status', 'clic-curso'),
            'submitted_on' => __('Enviada em', 'clic-curso'),
        ];
    }

    public function get_bulk_actions() {
        return [
            'select'   => __('Selecionar para o mural', 'clic-curso'),
            'unselect' => __('Não selecionar', 'clic-curso'),
            'delete'   => __('Remover', 'clic-curso'),
        ];
    }

    protected function get_views() {
        $counts  = clic_curso_count_by_status();
        $current = self::current_status();
        $views   = [];
        $labels  = [
            'new'          => __('Novas', 'clic-curso'),
            'selected'     => __('Selecionadas', 'clic-curso'),
            'not_selected' => __('Não selecionadas', 'clic-curso'),
            'all'          => __('Todas', 'clic-curso'),
        ];
        foreach ($labels as $status => $label) {
            $count = $status === 'all' ? array_sum($counts) : $counts[$status];
            $args  = ['status' => $status];
            if (self::current_question()) {
                $args['question'] = self::current_question();
            }
            $views[$status] = sprintf(
                '<a href="%s"%s>%s <span class="count">(%s)</span></a>',
                esc_url(clic_curso_admin_url($args)),
                $current === $status ? ' class="current" aria-current="page"' : '',
                esc_html($label),
                number_format_i18n($count)
            );
        }
        return $views;
    }

    /** Filtro por pergunta, ao lado das ações em lote. */
    protected function extra_tablenav($which) {
        if ($which !== 'top') {
            return;
        }
        $current = self::current_question();
        echo '<div class="alignleft actions">';
        echo '<label class="screen-reader-text" for="filter-question">' . esc_html__('Filtrar por pergunta', 'clic-curso') . '</label>';
        echo '<select name="question" id="filter-question"><option value="">' . esc_html__('Todas as perguntas', 'clic-curso') . '</option>';
        foreach (array_keys(clic_curso_questions()) as $question) {
            printf('<option value="%s"%s>%s</option>', esc_attr($question), selected($current, $question, false), esc_html(clic_curso_question_label($question)));
        }
        echo '</select>';
        submit_button(__('Filtrar', 'clic-curso'), '', 'filter_action', false);
        echo '</div>';
    }

    public function prepare_items() {
        global $wpdb;
        $table  = clic_curso_answers_table();
        $where  = ['1=1'];
        $params = [];
        if (self::current_status() !== 'all') {
            $where[]  = 'status = %s';
            $params[] = self::current_status();
        }
        if (self::current_question()) {
            $where[]  = 'question = %s';
            $params[] = self::current_question();
        }
        $sql_where = implode(' AND ', $where);
        $count_sql = "SELECT COUNT(*) FROM {$table} WHERE {$sql_where}";
        $total     = (int) $wpdb->get_var($params ? $wpdb->prepare($count_sql, ...$params) : $count_sql);
        $page      = $this->get_pagenum();

        $rows = $wpdb->get_results($wpdb->prepare(
            "SELECT * FROM {$table} WHERE {$sql_where} ORDER BY id DESC LIMIT %d OFFSET %d",
            ...array_merge($params, [self::PER_PAGE, ($page - 1) * self::PER_PAGE])
        ), ARRAY_A);

        $this->items = array_map('clic_curso_decode_row', $rows);
        $this->_column_headers = [$this->get_columns(), [], []];
        $this->set_pagination_args(['total_items' => $total, 'per_page' => self::PER_PAGE]);
    }

    public function no_items() {
        esc_html_e('Nenhuma resposta aqui.', 'clic-curso');
    }

    protected function column_cb($item) {
        return sprintf(
            '<label class="screen-reader-text" for="answer-%1$d">%2$s</label><input type="checkbox" id="answer-%1$d" name="ids[]" value="%1$d">',
            $item['id'],
            esc_html__('Marcar resposta', 'clic-curso')
        );
    }

    protected function column_answer($item) {
        $parts = [];
        foreach ($item['answer'] as $field => $value) {
            if ($value === '') {
                continue;
            }
            $text    = nl2br(esc_html($value));
            $parts[] = count($item['answer']) > 1
                ? '<strong>' . esc_html(clic_curso_field_label($field)) . ':</strong> ' . $text
                : $text;
        }
        return '<div style="max-width:70ch">' . implode('<br><br>', $parts) . '</div>' . $this->row_actions($this->actions_for($item));
    }

    /** Links de ação da linha. O status atual não aparece como ação. */
    private function actions_for($item) {
        $link = function ($action, $label, $class = '') use ($item) {
            $url = wp_nonce_url(
                clic_curso_admin_url(array_filter([
                    'action'   => $action,
                    'id'       => $item['id'],
                    'status'   => self::current_status(),
                    'question' => self::current_question(),
                    'paged'    => $this->get_pagenum() > 1 ? $this->get_pagenum() : null,
                ])),
                'clic_curso_' . $action . '_' . $item['id']
            );
            return sprintf('<a href="%s"%s>%s</a>', esc_url($url), $class ? ' class="' . esc_attr($class) . '"' : '', esc_html($label));
        };
        $actions = [
            'edit' => sprintf(
                '<a href="%s">%s</a>',
                esc_url(clic_curso_admin_url(['action' => 'edit', 'id' => $item['id']])),
                esc_html__('Editar', 'clic-curso')
            ),
        ];
        if ($item['status'] !== 'selected') {
            $actions['select'] = $link('select', __('Selecionar para o mural', 'clic-curso'));
        }
        if ($item['status'] !== 'not_selected') {
            $actions['unselect'] = $link('unselect', $item['status'] === 'selected' ? __('Tirar do mural', 'clic-curso') : __('Não selecionar', 'clic-curso'));
        }
        $actions['delete'] = $link('delete', __('Remover', 'clic-curso'), 'clic-curso-delete submitdelete');
        return $actions;
    }

    protected function column_question($item) {
        return esc_html(clic_curso_question_label($item['question']));
    }

    protected function column_status($item) {
        return esc_html(clic_curso_status_label($item['status']));
    }

    protected function column_submitted_on($item) {
        return esc_html(mysql2date(get_option('date_format'), $item['submitted_on']));
    }
}
