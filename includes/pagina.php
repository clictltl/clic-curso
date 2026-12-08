<?php
/**
 * Entrega a página do curso para /curso/...
 *
 * Endereços: o curso usa caminhos "lógicos", relativos à raiz do curso (/modulo-1/abertura/).
 * O dist/rotas.json (gerado por scripts/rotas.mjs) diz, para cada caminho conhecido, o título e o
 * caminho atual (canonical). Endereços antigos, aliases e códigos de tela levam ao atual com 301;
 * desconhecidos recebem 404, com a mesma página (o curso mostra "Página não encontrada").
 */

if (!defined('ABSPATH')) {
    exit;
}

/** Caminho do site a partir da raiz do domínio: "/" em produção, "/meu-site/" no local. */
function clic_curso_home_path() {
    $path = (string) wp_parse_url(home_url('/'), PHP_URL_PATH);
    return '/' . trim($path, '/') . ($path === '/' || $path === '' ? '' : '/');
}

/** Endereço base das telas: "/curso/" em produção, "/meu-site/curso/" no local. */
function clic_curso_route_base() {
    return clic_curso_home_path() . CLIC_CURSO_SLUG . '/';
}

/** Caminho lógico da requisição atual: "/curso/modulo-1/x" → "/modulo-1/x/"; "/curso" → "/". */
function clic_curso_caminho_logico() {
    $path = (string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    $path = rawurldecode($path);
    $base = clic_curso_route_base();
    $rest = strpos($path, $base) === 0 ? substr($path, strlen($base)) : '';
    $rest = trim($rest, '/');
    return $rest === '' ? '/' : '/' . $rest . '/';
}

/** dist/rotas.json decodificado (lido uma vez por requisição). */
function clic_curso_rotas() {
    static $rotas = null;
    if ($rotas === null) {
        $file  = CLIC_CURSO_DIR . 'dist/rotas.json';
        $rotas = file_exists($file) ? json_decode((string) file_get_contents($file), true) : [];
        if (!is_array($rotas)) {
            $rotas = [];
        }
    }
    return $rotas;
}

function clic_curso_servir() {
    $shell_file = CLIC_CURSO_DIR . 'dist/index.html';
    if (!file_exists($shell_file)) {
        status_header(503);
        nocache_headers();
        echo esc_html__('O curso está indisponível no momento.', 'clic-curso');
        exit;
    }

    $caminho = clic_curso_caminho_logico();
    $rotas   = clic_curso_rotas();
    $rota    = $rotas[$caminho] ?? null;
    $base    = clic_curso_route_base();

    // Endereço antigo, alias, código da tela ou a raiz do curso: leva ao endereço atual.
    if ($rota && $rota['canonical'] !== $caminho) {
        $destino = $base . ltrim($rota['canonical'], '/');
        $query   = (string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_QUERY);
        wp_redirect($destino . ($query !== '' ? '?' . $query : ''), 301, 'CLIC Curso');
        exit;
    }

    // Cabeçalhos que a publicação antiga (Vercel) também enviava.
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    header('Content-Type: text/html; charset=utf-8');

    if (!$rota) {
        status_header(404);
        header('X-Robots-Tag: noindex');
    } else {
        status_header(200);
    }

    echo clic_curso_montar_pagina((string) file_get_contents($shell_file), $rota, $caminho, $base);
    exit;
}

/**
 * Completa o dist/index.html:
 * - endereços relativos do build ("./assets/...") → pasta dist/ do plugin;
 * - window.CLIC_CURSO com as bases de endereço, antes do script do curso (ver src/base.js);
 * - <title> e rel=canonical da tela.
 */
function clic_curso_montar_pagina($html, $rota, $caminho, $base) {
    $dist = CLIC_CURSO_URL . 'dist/';
    $html = str_replace(['="./', "='./"], ['="' . esc_url($dist), "='" . esc_url($dist)], $html);

    $config = wp_json_encode([
        'assetBase' => (string) wp_parse_url($dist, PHP_URL_PATH),
        'routeBase' => $base,
    ], JSON_UNESCAPED_SLASHES);
    $head = "<script>window.CLIC_CURSO={$config};</script>\n";

    if ($rota) {
        $title = $rota['title'] . ' | CLIC';
        $head .= '  <link rel="canonical" href="' . esc_url(home_url('/' . CLIC_CURSO_SLUG . $caminho)) . '">' . "\n";
        // Função no replace: um título com $ não vira referência de grupo.
        $html = preg_replace_callback('/<title>.*?<\/title>/s', function () use ($title) {
            return '<title>' . esc_html($title) . '</title>';
        }, $html, 1);
    }

    // O script de configuração precisa vir antes do script do curso (type="module").
    $pos = strpos($html, '<script type="module"');
    if ($pos === false) {
        $pos = strpos($html, '</head>');
    }
    return substr($html, 0, $pos) . $head . '  ' . substr($html, $pos);
}
