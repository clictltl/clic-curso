<?php
/**
 * Rotas do mural (públicas, sem login):
 * - POST /wp-json/clic/v1/course/answers  {question, answer: {campo: texto}, website}
 * - GET  /wp-json/clic/v1/course/answers?question=m1-mural&page=1  só as selecionadas
 *
 * O POST não pede nonce: a página do curso vai para o cache, e o envio não depende de sessão.
 * Mesmo com o cookie de login, o WordPress trata a requisição sem nonce como anônima, então nada
 * liga a resposta a uma conta. Contra robôs: o campo "website" (escondido na página; quem o preenche
 * não é gente) e um limite de envios por hora para cada endereço de rede, contado num transient cujo
 * nome é um hash do IP. O IP não é gravado em lugar nenhum, e o transient expira em uma hora.
 */

if (!defined('ABSPATH')) {
    exit;
}

const CLIC_CURSO_RATE_LIMIT = 60; // envios por hora por endereço (uma turma inteira pode sair pelo mesmo IP)

add_action('rest_api_init', function () {
    register_rest_route('clic/v1', '/course/answers', [
        [
            'methods'             => 'POST',
            'callback'            => 'clic_curso_rest_submit',
            'permission_callback' => '__return_true',
        ],
        [
            'methods'             => 'GET',
            'callback'            => 'clic_curso_rest_mural',
            'permission_callback' => '__return_true',
            'args'                => [
                'question' => ['required' => true, 'type' => 'string', 'enum' => array_keys(clic_curso_questions())],
                'page'     => ['type' => 'integer', 'default' => 1, 'minimum' => 1],
            ],
        ],
    ]);
});

function clic_curso_rest_submit(WP_REST_Request $request) {
    $params = (array) $request->get_json_params();

    // Robô: responde como se tivesse gravado, para não ensinar a contornar.
    if (!empty($params['website'])) {
        return new WP_REST_Response(['success' => true], 201);
    }

    $question = is_string($params['question'] ?? null) ? $params['question'] : '';
    $answer   = clic_curso_clean_answer($question, $params['answer'] ?? null);
    if (is_wp_error($answer)) {
        return $answer;
    }

    $key   = 'clic_curso_rl_' . substr(hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), wp_salt('nonce')), 0, 32);
    $count = (int) get_transient($key);
    if ($count >= CLIC_CURSO_RATE_LIMIT) {
        return new WP_Error('rate_limited', 'Too many answers. Try again later.', ['status' => 429]);
    }
    set_transient($key, $count + 1, HOUR_IN_SECONDS);

    if (!clic_curso_insert_answer($question, $answer)) {
        return new WP_Error('db_error', 'Could not save the answer.', ['status' => 500]);
    }
    return new WP_REST_Response(['success' => true], 201);
}

function clic_curso_rest_mural(WP_REST_Request $request) {
    $response = new WP_REST_Response(clic_curso_mural($request['question'], (int) $request['page']));
    // O mural muda quando a curadoria seleciona: nada de cache no navegador nem no servidor.
    $response->header('Cache-Control', 'no-store');
    return $response;
}
