require('reflect-metadata');
const { Bootstrap } = require('@midwayjs/bootstrap');
const { ApplicationContext } = require('./dist/configuration');

Bootstrap.configure({
  imports: [ApplicationContext],
}).run();
