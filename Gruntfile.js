module.exports = function( grunt ) {

  grunt.initConfig({
    pkg: grunt.file.readJSON( "package.json" ),
    secret: grunt.file.readJSON('secret.json'),
    environments: {
      options: {
        local_path: 'dist',
        current_symlink: 'current',
        deploy_path: '/var/www'
      },
      production: {
        options: {
          host: '<%= secret.production.host %>',
          username: '<%= secret.production.username %>',
          privateKey: require('fs').readFileSync('data.pem'),
          releases_to_keep: '5',
          release_subdir: 'pepeza-web-app',
          readyTimeout: 100000
        }
      }
    },
    removelogging: {
      dist: {
        src: "dist/**/*.js",
        options: {}
      }
    }
  });

  //Load the tasks
  grunt.loadNpmTasks('grunt-remove-logging');
  grunt.loadNpmTasks('grunt-ssh-deploy');
};
