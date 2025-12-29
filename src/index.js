import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CourseProvider } from './context/CourseContext';

ReactDOM.render(
  <BrowserRouter>
    <CourseProvider>
      <App />
    </CourseProvider>
  </BrowserRouter>,
  document.getElementById('root')
);
