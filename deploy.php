<?php
require_once "vendor/deployer/deployer/recipe/common.php";

server('digital-ocean', '159.203.83.139')
    ->user('ubuntu')
    ->pemFile('data.pem')
    ->stage('production')
    ->env('deploy_path', '/var/www');


set('default_stage', 'production');
set('copy_dirs', [
    'dist',
    'dist/.htaccess'
 ]);

task('deploy:upload', function() {
    $files = get('copy_dirs');
    $releasePath = env('release_path');

    foreach ($files as $file)
    {
        upload($file, "{$releasePath}/{$file}");
    }

    //Remove dist parent
    run("mv {{release_path}}/dist/* {{release_path}}/");
    run("rm -r {{release_path}}/dist/");

});

task('deploy:htaccess', function() {

    run("cp /home/ubuntu/.htaccess {{release_path}}/");

});



task('deploy:production', [
    'deploy:prepare',
    'deploy:release',
    'deploy:upload',
    'deploy:htaccess',
    'deploy:symlink',
    'current',
])->desc('Deploy application to Produtction.');

after('deploy:production', 'success');
