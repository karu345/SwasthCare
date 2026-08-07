import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './index.css';
import HomePage from './landing_page/home/HomePage';
import PatientSignUp from './landing_page/signup/PatientSignUp';
import PatientLogIn from './landing_page/signup/PatientLogIn';
import DoctorSignUp from './landing_page/signup/DoctorSignUp';
import DoctorLogIn from './landing_page/signup/DoctorLogin';
import AboutPage from './landing_page/about/AboutPage';
import Form from './landing_page/contact/Form';
import DoctorDashboard from './landing_page/dashboard/Doctor/DoctorDashboard';
import PatientDashboard from './landing_page/dashboard/Patient/PatientDashboard';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/patient-signup' element={<PatientSignUp/>}></Route>
      <Route path='/patient-login' element={<PatientLogIn/>}></Route>
      <Route path='/doctor-signup' element={<DoctorSignUp/>}></Route>
      <Route path='/doctor-login' element={<DoctorLogIn/>}></Route>
      <Route path='/about' element={<AboutPage/>}></Route>
      <Route path='/contact' element={<Form/>}></Route>
      <Route path='/doctor-dashboard' element={<DoctorDashboard/>}></Route>
      <Route path='/patient-dashboard' element={<PatientDashboard/>}></Route>
    </Routes>
  </BrowserRouter>
);
