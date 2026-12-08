<?php
/**
 * Plugin Name: CLIC Curso
 * Description: Curso "Como integrar Computação ao Currículo", servido em /curso/. Conteúdo, desenho e código original de Fernanda Mascheti.
 * Version:     0.2.0
 * Author:      clic.tltl
 * License:     MIT
 * Text Domain: clic-curso
 *
 * O curso é um site estático (pasta dist/, gerada por `npm run build`). Este arquivo só:
 * - registra o endereço /curso/ e tudo abaixo dele;
 * - responde 404 aos endereços que o curso não conhece e leva os endereços antigos ao atual (301),
 *   a partir do dist/routes.json gerado no build;
 * - entrega o dist/index.html com o título da tela e as bases de endereço (includes/page.php);
 * - recebe as respostas das telas de fórum, sem identificação, e serve o mural (includes/rest.php);
 * - oferece a curadoria das respostas no painel (includes/admin.php).
 * A página não usa o tema (sem header, footer nem wp_head): o curso tem cabeçalho próprio.
 */

if (!defined('ABSPATH')) {
    exit;
}

define('CLIC_CURSO_DIR', plugin_dir_path(__FILE__));
define('CLIC_CURSO_URL', plugin_dir_url(__FILE__));
define('CLIC_CURSO_SLUG', 'curso');

require_once CLIC_CURSO_DIR . 'includes/page.php';
require_once CLIC_CURSO_DIR . 'includes/install.php';
require_once CLIC_CURSO_DIR . 'includes/answers.php';
require_once CLIC_CURSO_DIR . 'includes/rest.php';
if (is_admin()) {
    require_once CLIC_CURSO_DIR . 'includes/admin.php';
}

function clic_curso_add_rewrite_rules() {
    add_rewrite_rule('^' . CLIC_CURSO_SLUG . '(?:/.*)?$', 'index.php?clic_curso=1', 'top');
}
add_action('init', 'clic_curso_add_rewrite_rules');

add_filter('query_vars', function ($vars) {
    $vars[] = 'clic_curso';
    return $vars;
});

// Prioridade 0: antes do redirect_canonical do WordPress (10) e das regras do tema e do clic-core.
add_action('template_redirect', function () {
    if (get_query_var('clic_curso')) {
        clic_curso_serve();
    }
}, 0);

register_activation_hook(__FILE__, function () {
    clic_curso_install_tables();
    clic_curso_add_rewrite_rules();
    flush_rewrite_rules();
});
register_deactivation_hook(__FILE__, function () {
    flush_rewrite_rules();
});

// Aviso no painel se o build não foi enviado junto com o plugin.
add_action('admin_notices', function () {
    if (!current_user_can('activate_plugins') || file_exists(CLIC_CURSO_DIR . 'dist/index.html')) {
        return;
    }
    echo '<div class="notice notice-error"><p>'
        . esc_html__('CLIC Curso: a pasta dist/ não foi encontrada. Rode "npm run build" no plugin e envie a pasta dist/ junto.', 'clic-curso')
        . '</p></div>';
});
