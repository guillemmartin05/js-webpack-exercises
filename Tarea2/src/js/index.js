import { setupFormEventHandlers } from './events.js';
require('materialize-css');
import '../styles/main.css';


document.addEventListener('DOMContentLoaded', function() {
  setupFormEventHandlers();
});
