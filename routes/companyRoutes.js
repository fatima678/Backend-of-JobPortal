// import express from 'express';
// import { getCompanyData, loginCompany, registerCompany } from '../controllers/companyController.js';
// import upload from '../config/multer.js';
// import { 
//   getCompanyData, 
//   loginCompany, 
//   registerCompany, 
//   postJob, 
//   getCompanyJobApplicants, 
//   getCompanyPostedJobs, 
//   changeJobApplicationsStatus, 
//   changeVisibility 
// } from '../controllers/companyController.js';

// const router = express.Router();

// // Register a company
// router.post('/register', upload.single('image'), registerCompany);

// // Company login
// router.post('/login', loginCompany);

// // Get company data
// router.get('/company', getCompanyData);
// // Post a job
// router.post('/post-job', postJob);

// // Get Applicants Data of Company
// router.get('/applicants', getCompanyJobApplicants);

// // Get Company Job List
// router.get('/list-jobs', getCompanyPostedJobs);

// // Change Applications Status
// router.post('/change-status', changeJobApplicationStatus);

// // Change Applications Visibility
// router.post('/change-visibility', changeVisibility);

// export default router;



import express from 'express';
import upload from '../config/multer.js';
import { 
  getCompanyData, 
  loginCompany, 
  registerCompany, 
  postJob, 
  getCompanyJobApplicants, 
  getCompanyPostedJobs, 
  changeJobApplicationsStatus, 
  changeVisibility 
} from '../controllers/companyController.js';

const router = express.Router();

// Register a company
router.post('/register', upload.single('image'), registerCompany);

// Company login
router.post('/login', loginCompany);

// Get company data
router.get('/company', getCompanyData);

// Post a job
router.post('/post-job', postJob);

// Get Applicants Data of Company
router.get('/applicants', getCompanyJobApplicants);

// Get Company Job List
router.get('/list-jobs', getCompanyPostedJobs);

// Change Applications Status
router.post('/change-status', changeJobApplicationsStatus);

// Change Applications Visibility
router.post('/change-visibility', changeVisibility);

export default router;
