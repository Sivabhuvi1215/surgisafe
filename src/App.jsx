import React, { useState, useEffect, useRef } from 'react';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.44.2/+esm';
import style from "./surgi"

const supabaseUrl = 'https://zywgnaonfhpplgknfwft.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5d2duYW9uZmhwcGxna25md2Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMTY5NjcsImV4cCI6MjA3MTc5Mjk2N30.tWyhBj85B5LynlLH09yypbBEnFq_1LSId_c4IE-pi6s';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function HospitalManagementApp() {
  console.log('🏥 App Component Rendered');
  
  // State management
  const [currentView, setCurrentView] = useState('login');
  const [loggedInHospital, setLoggedInHospital] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  
  // Data states
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [treatments, setTreatments] = useState([]);
  
  // Form states
  const [hospitalCode, setHospitalCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [aadhaarId, setAadhaarId] = useState("");
  const [biometricHash, setBiometricHash] = useState("");
  
  // Generic Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, message: '', onConfirm: () => {} });
  
  // File upload states
  const [uploadingFile, setUploadingFile] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  
  // UI states
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  // Refs for LoginView input fields
  const hospitalCodeRef = useRef(null);
  const passwordRef = useRef(null);
  const aadhaarRef = useRef(null);
  const biometricRef = useRef(null);

    useEffect(() => {
    console.log('🔄 Effect: loggedInHospital or currentView changed', { 
      hospital: loggedInHospital?.hospital_name, 
      view: currentView 
    });
    if (loggedInHospital && currentView === 'departments') {
      fetchDepartments();
    }
  }, [loggedInHospital, currentView]);

  useEffect(() => {
    console.log('🔄 Effect: currentView changed to:', currentView);
    if (currentView === 'login') {
      setTimeout(() => {
        console.log('🎯 Focusing hospital code input');
        // hospitalCodeRef.current?.focus();
      }, 100);
    }
  }, [currentView]);


  // Simple encryption/decryption functions
  const encryptData = (data) => {
    console.log('🔐 Encrypting data:', data);
    try {
      const encrypted = btoa(JSON.stringify(data));
      console.log('✅ Data encrypted successfully');
      return encrypted;
    } catch (error) {
      console.error('❌ Encryption failed:', error);
      return data;
    }
  };

  const decryptData = (encryptedData) => {
    console.log('🔓 Decrypting data:', encryptedData);
    try {
      const decrypted = JSON.parse(atob(encryptedData));
      console.log('✅ Data decrypted successfully');
      return decrypted;
    } catch (error) {
      console.error('❌ Decryption failed:', error);
      return encryptedData;
    }
  };

  // Hospital Login
  const handleLogin = async () => {
    console.log('🔑 Login attempt:', { hospitalCode, passwordLength: password.length });
    
    if (!hospitalCode.trim() || !password.trim()) {
      console.log('❌ Login validation failed: Missing credentials');
      setError('Please enter both hospital code and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('🔍 Querying hospitals table...');
      const { data, error } = await supabase
        .from('hospitals')
        .select('*')
        .eq('hospital_code', hospitalCode.trim())
        .eq('password', password)
        .single();

      console.log('📊 Login query result:', { data, error });

      if (error) {
        console.log('❌ Login failed:', error);
        setError('Invalid hospital code or password');
        return;
      }

      if (data) {
        console.log('✅ Login successful:', data.hospital_name);
        setLoggedInHospital(data);
        setCurrentView('departments');
        setHospitalCode('');
        setPassword('');
      }
    } catch (err) {
      console.error('💥 Login error:', err);
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  // Login key press handler for navigation and login
  const handleLoginKeyPress = (e, nextFieldRef) => {
    console.log('⌨️ Key pressed:', e.key);
    if (e.key === 'Enter') {
      e.preventDefault();
      if (nextFieldRef) {
        console.log('🎯 Focusing next field');
        nextFieldRef.current.focus();
      } else {
        console.log('🚀 Triggering login');
        handleLogin();
      }
    }
  };

  // Fetch Functions
  const fetchDepartments = async () => {
    console.log('🏢 Fetching departments for hospital:', loggedInHospital?.id);
    if (loggedInHospital) {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('departments')
          .select('id, department_name')
          .eq('hospital_id', loggedInHospital.id)
          .order('department_name');

        console.log('📊 Departments fetch result:', { data, error });

        if (error) throw error;
        setDepartments(data || []);
        console.log('✅ Departments loaded:', data?.length || 0);
      } catch (err) {
        console.error('❌ Failed to fetch departments:', err);
        setError('Failed to fetch departments');
      } finally {
        setLoading(false);
      }
    }
  };

  const fetchDoctors = async (departmentId) => {
    console.log('👨‍⚕️ Fetching doctors for department:', departmentId);
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('doctors')
        .select('id, doctor_name, specialization')
        .eq('department_id', departmentId)
        .order('doctor_name');

      console.log('📊 Doctors fetch result:', { data, error });

      if (error) throw error;
      setDoctors(data || []);
      console.log('✅ Doctors loaded:', data?.length || 0);
    } catch (err) {
      console.error('❌ Failed to fetch doctors:', err);
      setError('Failed to fetch doctors');
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    console.log('👤 Fetching all patients');
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .order('patient_name');

      console.log('📊 Patients fetch result:', { data, error });

      if (error) throw error;
      setPatients(data || []);
      console.log('✅ Patients loaded:', data?.length || 0);
    } catch (err) {
      console.error('❌ Failed to fetch patients:', err);
      setError('Failed to fetch patients');
    } finally {
      setLoading(false);
    }
  };

  const fetchTreatments = async (patientId) => {
    console.log('📋 Fetching treatments for patient:', patientId);
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('treatments')
        .select(`
          *,
          doctors(doctor_name, specialization)
        `)
        .eq('patient_id', patientId)
        .order('date', { ascending: false });

      console.log('📊 Treatments fetch result:', { data, error });

      if (error) throw error;
      setTreatments(data || []);
      console.log('✅ Treatments loaded:', data?.length || 0);
    } catch (err) {
      console.error('❌ Failed to fetch treatments:', err);
      setError('Failed to fetch treatments');
    } finally {
      setLoading(false);
    }
  };

  // File Upload Function
  const handleFileUpload = async (file, patientId) => {
    console.log('📁 Starting file upload:', { fileName: file?.name, patientId });
    if (!file) return null;

    setUploadingFile(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `patients/${patientId}/${fileName}`;

      console.log('⬆️ Uploading to path:', filePath);

      const { data, error } = await supabase.storage
        .from('reports')
        .upload(filePath, file);

      console.log('📊 File upload result:', { data, error });

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('reports')
        .getPublicUrl(filePath);

      console.log('✅ File uploaded successfully:', publicUrl);
      return publicUrl;
    } catch (err) {
      console.error('❌ File upload failed:', err);
      setError('Failed to upload file');
      return null;
    } finally {
      setUploadingFile(false);
    }
  };

  // Generic CRUD Functions
  const openModal = (type, item = null) => {
    console.log('📝 Opening modal:', { type, item: item?.id || 'new' });
    setModalType(type);
    setEditingItem(item);
    setSelectedFile(null);
    setError('');
    
    // Initialize form data based on type
    let initialFormData = {};
    switch (type) {
      case 'department':
        initialFormData = item ? { department_name: item.department_name } : { department_name: '' };
        break;
      case 'doctor':
        initialFormData = item ? 
          { doctor_name: item.doctor_name, specialization: item.specialization } : 
          { doctor_name: '', specialization: '' };
        break;
      case 'patient':
        initialFormData = item ? {
          patient_name: item.patient_name,
          dob: item.dob,
          gender: item.gender,
          contact_info: item.contact_info,
          address: item.address,
          blood_group: item.blood_group,
          aadhaar_id: item.aadhaar_id || '',
          biometric_hash: item.biometric_hash || ''
        } : {
          patient_name: '',
          dob: '',
          gender: 'Male',
          contact_info: '',
          address: '',
          blood_group: 'O+',
          aadhaar_id: aadhaarId.trim() || '',
          biometric_hash: biometricHash.trim() || ''
        };
        break;
      case 'treatment':
        initialFormData = item ? {
          diagnosis: item.diagnosis,
          treatment_summary: item.treatment_summary,
          encrypted_data: item.encrypted_data ? decryptData(item.encrypted_data) : '',
          report_url: item.report_url
        } : {
          diagnosis: '',
          treatment_summary: '',
          encrypted_data: '',
          report_url: ''
        };
        break;
      default:
        initialFormData = {};
    }
    
    console.log('🔄 Setting form data:', initialFormData);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const handleSave = async () => {
    console.log('💾 Starting save operation:', { modalType, formData, editingItem: editingItem?.id });
    
    if (!validateForm()) {
      console.log('❌ Form validation failed');
      return;
    }

    setActionLoading(true);
    setError('');

    try {
      switch (modalType) {
        case 'department':
          console.log('🏢 Saving department...');
          await saveDepartment();
          break;
        case 'doctor':
          console.log('👨‍⚕️ Saving doctor...');
          await saveDoctor();
          break;
        case 'patient':
          console.log('👤 Saving patient...');
          await savePatient();
          break;
        case 'treatment':
          console.log('📋 Saving treatment...');
          await saveTreatment();
          break;
        default:
          console.error('❌ Invalid modal type:', modalType);
          throw new Error('Invalid modal type');
      }

      console.log('✅ Save operation completed successfully');
      setShowModal(false);
      
      // Refresh appropriate data
      if (modalType === 'department') {
        fetchDepartments();
      }
      else if (modalType === 'doctor') {
        fetchDoctors(selectedDepartment.id);
      }
      else if (modalType === 'patient') {
        setAadhaarId('');
        setBiometricHash('');
        setPatients([]);
        setCurrentView('patients');
      }
      else if (modalType === 'treatment') {
        fetchTreatments(selectedPatient.id);
      }
    } catch (err) {
      console.error('💥 Save operation failed:', err);
      setError(`Failed to save ${modalType}: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const validateForm = () => {
    console.log('✅ Validating form:', { modalType, formData });
    
    switch (modalType) {
      case 'department':
        if (!formData.department_name?.trim()) {
          console.log('❌ Department validation failed: Missing name');
          setError('Department name is required');
          return false;
        }
        break;
      case 'doctor':
        if (!formData.doctor_name?.trim() || !formData.specialization?.trim()) {
          console.log('❌ Doctor validation failed: Missing required fields');
          setError('Doctor name and specialization are required');
          return false;
        }
        break;
      case 'patient':
        if (!formData.patient_name?.trim() || !formData.contact_info?.trim() || !formData.aadhaar_id?.trim()) {
          console.log('❌ Patient validation failed: Missing required fields');
          setError('Patient name, contact info, and Aadhaar ID are required');
          return false;
        }
        // Validate Aadhaar ID format (12 digits)
        if (!/^\d{12}$/.test(formData.aadhaar_id.trim())) {
          setError('Aadhaar ID must be exactly 12 digits');
          return false;
        }
        break;
      case 'treatment':
        if (!formData.diagnosis?.trim() || !formData.treatment_summary?.trim()) {
          console.log('❌ Treatment validation failed: Missing required fields');
          setError('Diagnosis and treatment summary are required');
          return false;
        }
        break;
      default:
        console.log('❌ Unknown modal type for validation:', modalType);
        return false;
    }
    
    console.log('✅ Form validation passed');
    return true;
  };

  // Individual save functions
  const saveDepartment = async () => {
    const payload = {
      hospital_id: loggedInHospital.id,
      department_name: formData.department_name.trim()
    };
    
    console.log('🏢 Department payload:', payload);
    
    if (editingItem) {
      console.log('🔄 Updating existing department:', editingItem.id);
      const { error } = await supabase.from('departments').update(payload).eq('id', editingItem.id);
      if (error) throw error;
    } else {
      console.log('➕ Creating new department');
      const { error } = await supabase.from('departments').insert([payload]);
      if (error) throw error;
    }
  };

  const saveDoctor = async () => {
    const payload = {
      department_id: selectedDepartment.id,
      doctor_name: formData.doctor_name.trim(),
      specialization: formData.specialization.trim()
    };
    
    console.log('👨‍⚕️ Doctor payload:', payload);
    
    if (editingItem) {
      console.log('🔄 Updating existing doctor:', editingItem.id);
      const { error } = await supabase.from('doctors').update(payload).eq('id', editingItem.id);
      if (error) throw error;
    } else {
      console.log('➕ Creating new doctor');
      const { error } = await supabase.from('doctors').insert([payload]);
      if (error) throw error;
    }
  };

  const savePatient = async () => {
    // Clean and validate the data
    const cleanedData = {
      patient_name: formData.patient_name?.trim() || '',
      dob: formData.dob || null,
      gender: formData.gender || 'Male',
      contact_info: formData.contact_info?.trim() || '',
      address: formData.address?.trim() || null,
      blood_group: formData.blood_group || 'O+',
      aadhaar_id: formData.aadhaar_id?.trim() || '',
      biometric_hash: formData.biometric_hash?.trim() || null,
      hospital_id: loggedInHospital.id
    };

    // Remove empty strings and convert to null where appropriate
    const payload = Object.fromEntries(
      Object.entries(cleanedData).map(([key, value]) => [
        key, 
        value === '' && key !== 'patient_name' && key !== 'contact_info' && key !== 'aadhaar_id' ? null : value
      ])
    );
    
    console.log('👤 Patient payload:', payload);
    
    try {
      if (editingItem) {
        console.log('🔄 Updating existing patient:', editingItem.id);
        const { error } = await supabase.from('patients').update(payload).eq('id', editingItem.id);
        if (error) {
          console.error('Update error:', error);
          throw error;
        }
      } else {
        console.log('➕ Creating new patient');
        const { error } = await supabase.from('patients').insert([payload]);
        if (error) {
          console.error('Insert error:', error);
          throw error;
        }
      }
    } catch (err) {
      console.error('Patient save error:', err);
      if (err.code === '23505') {
        throw new Error('A patient with this Aadhaar ID already exists');
      }
      throw err;
    }
  };

  const saveTreatment = async () => {
    let reportUrl = formData.report_url;
    
    if (selectedFile) {
      console.log('📁 Uploading file before saving treatment...');
      reportUrl = await handleFileUpload(selectedFile, selectedPatient.id);
      if (!reportUrl) throw new Error('File upload failed');
    }

    const cleanedData = {
      patient_id: selectedPatient.id,
      doctor_id: selectedDoctor.id,
      hospital_id: loggedInHospital.id,
      diagnosis: formData.diagnosis?.trim() || '',
      treatment_summary: formData.treatment_summary?.trim() || '',
      encrypted_data: formData.encrypted_data?.trim() ? encryptData(formData.encrypted_data.trim()) : null,
      report_url: reportUrl || null,
      date: new Date().toISOString().split('T')[0]
    };

    // Remove empty strings and convert to null where appropriate
    const payload = Object.fromEntries(
      Object.entries(cleanedData).map(([key, value]) => [
        key, 
        value === '' && key !== 'diagnosis' && key !== 'treatment_summary' ? null : value
      ])
    );
    
    console.log('📋 Treatment payload:', payload);
    
    try {
      if (editingItem) {
        console.log('🔄 Updating existing treatment:', editingItem.id);
        const { error } = await supabase.from('treatments').update(payload).eq('id', editingItem.id);
        if (error) {
          console.error('Treatment update error:', error);
          throw error;
        }
      } else {
        console.log('➕ Creating new treatment');
        const { error } = await supabase.from('treatments').insert([payload]);
        if (error) {
          console.error('Treatment insert error:', error);
          throw error;
        }
      }
    } catch (err) {
      console.error('Treatment save error:', err);
      throw err;
    }
  };

  // Delete functions
  const handleDelete = async (type, id) => {
    console.log('🗑️ Delete request:', { type, id });
    setConfirmModal({
      isOpen: true,
      message: `Are you sure you want to delete this ${type}?`,
      onConfirm: async () => {
        console.log('✅ Delete confirmed');
        setActionLoading(true);
        try {
          let tableName = type === 'department' ? 'departments' : 
                          type === 'doctor' ? 'doctors' : 
                          type === 'patient' ? 'patients' : 'treatments';
          
          console.log('🗑️ Deleting from table:', tableName);
          const { error } = await supabase.from(tableName).delete().eq('id', id);

          if (error) throw error;

          console.log('✅ Delete successful');

          if (type === 'department') {
            fetchDepartments();
          }
          else if (type === 'doctor') {
            fetchDoctors(selectedDepartment.id);
          }
          else if (type === 'patient') {
            setAadhaarId('');
            setBiometricHash('');
            setPatients([]);
            setCurrentView('patients');
          }
          else if (type === 'treatment') {
            fetchTreatments(selectedPatient.id);
          }

        } catch (err) {
          console.error('❌ Delete failed:', err);
          setError(`Failed to delete ${type}`);
        } finally {
          setActionLoading(false);
          setConfirmModal({ isOpen: false, message: '', onConfirm: () => {} });
        }
      },
      onCancel: () => {
        console.log('❌ Delete cancelled');
        setConfirmModal({ isOpen: false, message: '', onConfirm: () => {} });
      }
    });
  };

  // Search Function for PatientsView
  const searchPatients = async () => {
    console.log('🔍 Starting patient search:', { aadhaarId, biometricHash });
    setLoading(true);
    setError('');
    setPatients([]);

    let query;

    if (aadhaarId.trim()) {
      console.log('🔍 Searching by Aadhaar ID:', aadhaarId.trim());
      query = supabase.from('patients').select('*').eq('aadhaar_id', aadhaarId.trim());
    } else if (biometricHash.trim()) {
      console.log('🔍 Searching by Biometric Hash:', biometricHash.trim());
      query = supabase.from('patients').select('*').eq('biometric_hash', biometricHash.trim());
    } else {
      console.log('❌ Search validation failed: No search criteria');
      setLoading(false);
      setError('Please enter either an Aadhaar ID or a Biometric Hash to search.');
      return;
    }

    try {
      const { data, error } = await query.single();
      console.log('📊 Patient search result:', { data, error });
      
      if (error || !data) {
        console.log('❌ No patient found');
        setError("No patient found with the provided details.");
        setPatients([]);
      } else {
        console.log('✅ Patient found:', data.patient_name);
        setPatients([data]);
      }
    } catch (err) {
      console.error('💥 Search error:', err);
      setError('An error occurred during search.');
    } finally {
      setLoading(false);
    }
  };

  // Navigation handlers
  const handleDepartmentSelect = async (department) => {
    console.log('🏢 Department selected:', department.department_name);
    setSelectedDepartment(department);
    await fetchDoctors(department.id);
    setCurrentView('doctors');
  };

  const handleDoctorSelect = async (doctor) => {
    console.log('👨‍⚕️ Doctor selected:', doctor.doctor_name);
    setSelectedDoctor(doctor);
    setAadhaarId('');
    setBiometricHash('');
    setPatients([]);
    setCurrentView('patients');
  };

  const handlePatientSelect = async (patient) => {
    console.log('👤 Patient selected:', patient.patient_name);
    setSelectedPatient(patient);
    await fetchTreatments(patient.id);
    setCurrentView('treatments');
  };

  const handleBackToDepartments = () => {
    console.log('⬅️ Navigating back to departments');
    setCurrentView('departments');
    setSelectedDepartment(null);
    setSelectedDoctor(null);
    setSelectedPatient(null);
  };

  const handleBackToDoctors = () => {
    console.log('⬅️ Navigating back to doctors');
    setCurrentView('doctors');
    setSelectedDoctor(null);
    setSelectedPatient(null);
  };
  
  const handleBackToPatients = () => {
    console.log('⬅️ Navigating back to patients');
    setCurrentView('patients');
    setSelectedPatient(null);
    setAadhaarId('');
    setBiometricHash('');
  };

  const handleLogout = () => {
    console.log('🚪 Logging out');
    setLoggedInHospital(null);
    setDepartments([]);
    setDoctors([]);
    setPatients([]);
    setTreatments([]);
    setSelectedDepartment(null);
    setSelectedDoctor(null);
    setSelectedPatient(null);
    setCurrentView('login');
    setError('');
  };

  // Effects

  // Modal Component
  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
      <div className="modal-overlay">
        <div className="modal-container">
          <div className="modal-header">
            <h3 className="modal-title">{title}</h3>
            <button onClick={onClose} className="modal-close">✕</button>
          </div>
          <div className="modal-content-wrapper">
            {children}
          </div>
        </div>
      </div>
    );
  };

  // Confirm Modal Component
  const ConfirmModal = ({ isOpen, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;
    return (
      <Modal isOpen={isOpen} onClose={onCancel} title="Confirm Action">
        <div className="modal-content">
          <p className="modal-message">{message}</p>
          <div className="modal-actions">
            <button onClick={onConfirm} className="btn btn-danger">Confirm</button>
            <button onClick={onCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </div>
      </Modal>
    );
  };

  const ModalContent = () => {
    const titles = {
      department: editingItem ? "Edit Department" : "Add Department",
      doctor: editingItem ? "Edit Doctor" : "Add Doctor",
      patient: editingItem ? "Edit Patient" : "Add Patient",
      treatment: editingItem ? "Edit Treatment" : "Add Treatment",
    };

    return (
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={titles[modalType]}
      >
        <div className="modal-content">
          {error && <div className="error-alert">{error}</div>}
          {modalType === 'department' && (
            <div className="form-group">
              <label className="form-label">Department Name *</label>
              <input
                type="text"
                value={formData.department_name || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, department_name: e.target.value }))}
                className="form-input"
                placeholder="e.g., Cardiology, Neurology"
              />
            </div>
          )}

        
          {modalType === 'doctor' && (
            <>
              <div className="form-group">
                <label className="form-label">Doctor Name *</label>
                <input
                  type="text"
                  value={formData.doctor_name || ''}
                  onChange={(e) => handleFormDataChange('doctor_name', e.target.value)}
                  className="form-input"
                  placeholder="e.g., Dr. John Smith"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Specialization *</label>
                <input
                  type="text"
                  value={formData.specialization || ''}
                  onChange={(e) => handleFormDataChange('specialization', e.target.value)}
                  className="form-input"
                  placeholder="e.g., Cardiologist, Neurologist"
                />
              </div>
            </>
          )}
          {modalType === 'patient' && (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Patient Name *</label>
                  <input
                    type="text"
                    value={formData.patient_name || ''}
                    onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                    className="form-input"
                    placeholder="Full name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dob || ''}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select
                    value={formData.gender || 'Male'}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="form-input"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Blood Group</label>
                  <select
                    value={formData.blood_group || 'O+'}
                    onChange={(e) => setFormData({ ...formData, blood_group: e.target.value })}
                    className="form-input"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Aadhaar ID</label>
                <input
                  type="text"
                  value={formData.aadhaar_id || ''}
                  onChange={(e) => setFormData({ ...formData, aadhaar_id: e.target.value })}
                  className="form-input"
                  placeholder="Enter Aadhaar ID"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Biometric Hash</label>
                <input
                  type="text"
                  value={formData.biometric_hash || ''}
                  onChange={(e) => setFormData({ ...formData, biometric_hash: e.target.value })}
                  className="form-input"
                  placeholder="Enter biometric hash (optional)"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Contact Info *</label>
                <input
                  type="tel"
                  value={formData.contact_info || ''}
                  onChange={(e) => setFormData({ ...formData, contact_info: e.target.value })}
                  className="form-input"
                  placeholder="Phone number"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea
                  value={formData.address || ''}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="form-textarea"
                  placeholder="Full address"
                />
              </div>
            </>
          )}
          {modalType === 'treatment' && (
            <>
              <div className="form-group">
                <label className="form-label">Diagnosis *</label>
                <input
                  type="text"
                  value={formData.diagnosis || ''}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  className="form-input"
                  placeholder="Primary diagnosis"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Treatment Summary *</label>
                <textarea
                  value={formData.treatment_summary || ''}
                  onChange={(e) => setFormData({ ...formData, treatment_summary: e.target.value })}
                  className="form-textarea"
                  placeholder="Detailed treatment summary"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Private Notes (Encrypted)</label>
                <textarea
                  value={formData.encrypted_data || ''}
                  onChange={(e) => setFormData({ ...formData, encrypted_data: e.target.value })}
                  className="form-textarea"
                  placeholder="Confidential notes (will be encrypted)"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Report File (PDF/DOC)</label>
                <input
                  type="file"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  accept=".pdf,.doc,.docx"
                  className="form-input"
                />
                {formData.report_url && (
                  <p className="file-status">✓ Current file attached</p>
                )}
              </div>
            </>
          )}
          <div className="modal-actions">
            <button
              onClick={handleSave}
              disabled={actionLoading || uploadingFile}
              className="btn btn-primary"
            >
              {actionLoading || uploadingFile ? 'Saving...' : (editingItem ? 'Update' : 'Save')}
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    );
  };

  const LoginView = () => (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">🏥</div>
          <h1 className="login-title">Hospital Login</h1>
          <p className="login-subtitle">Enter your hospital credentials</p>
        </div>
        {error && <div className="error-alert">{error}</div>}
        <div className="login-form">
          <div className="form-group">
            <label className="form-label">Hospital Code *</label>
            <input
              type="text"
              value={hospitalCode}
              onChange={(e) => setHospitalCode(e.target.value)}
              // onKeyDown={(e) => handleLoginKeyPress(e, passwordRef)}
              // ref={hospitalCodeRef}
              className="form-input"
              placeholder="Enter hospital code"
              // disabled={loading}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => handleLoginKeyPress(e, null)}
                ref={passwordRef}
                className="form-input"
                placeholder="Enter password"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
                disabled={loading}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          <button
            onClick={handleLogin}
            disabled={loading}
            className="login-button"
          >
            {loading ? (
              <div className="loading-spinner"></div>
            ) : (
              <>
                <span className="btn-icon">🔒</span>
                Login
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  const DepartmentsView = () => (
    <div className="page-container">
      <div className="page-header">
        <div className="header-content">
          <div className="header-info">
            <h1 className="page-title">Departments</h1>
            <p className="page-subtitle">{loggedInHospital?.hospital_name}</p>
          </div>
          <div className="header-actions">
            <button
              onClick={() => openModal('department')}
              className="btn btn-primary"
            >
              <span className="btn-icon">➕</span>
              Add Department
            </button>
            <button
              onClick={handleLogout}
              className="btn btn-outline"
            >
              <span className="btn-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </div>
      <div className="page-content">
        {error && <div className="error-alert">{error}</div>}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : departments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3 className="empty-title">No Departments Yet</h3>
            <p className="empty-description">Get started by adding your first department.</p>
            <button
              onClick={() => openModal('department')}
              className="btn btn-primary"
            >
              <span className="btn-icon">➕</span>
              Add First Department
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {departments.map((department) => (
              <div key={department.id} className="card">
                <div className="card-header">
                  <div className="card-icon department-icon">👥</div>
                  <div className="card-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal('department', department);
                      }}
                      className="icon-btn edit-btn"
                      title="Edit Department"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete('department', department.id);
                      }}
                      className="icon-btn delete-btn"
                      title="Delete Department"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <h3 className="card-title">{department.department_name}</h3>
                <button
                  onClick={() => handleDepartmentSelect(department)}
                  className="card-action"
                >
                  View Doctors →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const DoctorsView = () => (
    <div className="page-container">
      <div className="page-header">
        <div className="header-content">
          <div className="header-nav">
            <button onClick={handleBackToDepartments} className="back-btn">⬅️</button>
            <div className="header-info">
              <h1 className="page-title">Doctors</h1>
              <p className="page-subtitle">
                {selectedDepartment?.department_name} • {loggedInHospital?.hospital_name}
              </p>
            </div>
          </div>
          <div className="header-actions">
            <button onClick={() => openModal('doctor')} className="btn btn-success">
              <span className="btn-icon">➕</span>
              Add Doctor
            </button>
            <button onClick={handleLogout} className="btn btn-outline">
              <span className="btn-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </div>
      <div className="page-content">
        {error && <div className="error-alert">{error}</div>}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : doctors.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🩺</div>
            <h3 className="empty-title">No Doctors Yet</h3>
            <p className="empty-description">Get started by adding your first doctor.</p>
            <button onClick={() => openModal('doctor')} className="btn btn-success">
              <span className="btn-icon">➕</span>
              Add First Doctor
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="card">
                <div className="card-header">
                  <div className="card-icon doctor-icon">🩺</div>
                  <div className="card-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal('doctor', doctor);
                      }}
                      className="icon-btn edit-btn"
                      title="Edit Doctor"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete('doctor', doctor.id);
                      }}
                      className="icon-btn delete-btn"
                      title="Delete Doctor"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <h3 className="card-title">{doctor.doctor_name}</h3>
                <p className="card-subtitle">{doctor.specialization}</p>
                <button
                  onClick={() => handleDoctorSelect(doctor)}
                  className="card-action"
                >
                  View Patients →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Patients View with Aadhaar and Biometric search
  const PatientsView = () => {
    return (
      <div className="page-container">
        <div className="page-header">
          <div className="header-content">
            <div className="header-nav">
              <button onClick={handleBackToDoctors} className="back-btn">⬅️</button>
              <div className="header-info">
                <h1 className="page-title">Patients</h1>
                <p className="page-subtitle">
                  Dr. {selectedDoctor?.doctor_name} • {selectedDepartment?.department_name}
                </p>
              </div>
            </div>
            <div className="header-actions">
              <button onClick={handleLogout} className="btn btn-outline">
                <span className="btn-icon">🚪</span> Logout
              </button>
            </div>
          </div>
        </div>

        <div className="page-content">
          <div className="search-bar">
            <h3 className="search-title">Find Patient Record</h3>
            <div className="search-group">
              <div className="flex-1">
                <label className="search-label">Search by Aadhaar ID</label>
                <input
                  type="text"
                  placeholder="Enter Aadhaar ID..."
                  value={aadhaarId}
                  onChange={(e) => {
                    setAadhaarId(e.target.value);
                    setBiometricHash(''); // Clear other search field
                  }}
                  onKeyDown={(e) => e.key === "Enter" && searchPatients()}
                  ref={aadhaarRef}
                  className="form-input"
                />
              </div>
              <p className="search-or">OR</p>
              <div className="flex-1">
                <label className="search-label">Search by Biometric Hash</label>
                <input
                  type="text"
                  placeholder="Enter biometric hash..."
                  value={biometricHash}
                  onChange={(e) => {
                    setBiometricHash(e.target.value);
                    setAadhaarId(''); // Clear other search field
                  }}
                  onKeyDown={(e) => e.key === "Enter" && searchPatients()}
                  ref={biometricRef}
                  className="form-input"
                />
              </div>
            </div>
            <button onClick={searchPatients} className="btn btn-accent-purple mt-4">
              <span className="btn-icon">🔍</span> Search
            </button>
          </div>

          {loading ? (
            <div className="loading-container"><div className="loading-spinner"></div></div>
          ) : error ? (
            <div className="empty-state">
              <div className="empty-icon">❌</div>
              <h3 className="empty-title">Patient Not Found</h3>
              <p className="empty-description">The provided Aadhaar ID or Biometric Hash did not match any patient in your records.</p>
              <button
                onClick={() => openModal('patient')}
                className="btn btn-primary"
              >
                <span className="btn-icon">➕</span> Add New Patient
              </button>
            </div>
          ) : patients.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🤒</div>
              <h3 className="empty-title">No Patient Found</h3>
              <p className="empty-description">Search for a patient using one of the options above.</p>
            </div>
          ) : (
            <div className="card-grid mt-6">
              {patients.map((patient) => (
                <div key={patient.id} className="card patient-dashboard">
                  <div className="card-header">
                    <div className="card-icon patient-icon">👤</div>
                    <div className="card-actions">
                      <button
                        onClick={() => openModal('patient', patient)}
                        className="icon-btn edit-btn"
                        title="Edit Patient"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete('patient', patient.id)}
                        className="icon-btn delete-btn"
                        title="Delete Patient"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <h3 className="card-title">{patient.patient_name}</h3>
                  <div className="patient-details">
                    <p>🆔 Aadhaar: {patient.aadhaar_id}</p>
                    <p>📅 DOB: {new Date(patient.dob).toLocaleDateString()}</p>
                    <p>⚧ Gender: {patient.gender}</p>
                    <p>📞 Contact: {patient.contact_info}</p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => openModal("treatment", patient)}
                      className="btn btn-accent-orange"
                    >
                      <span className="btn-icon">➕</span> Add Treatment
                    </button>
                    <button
                      onClick={() => handlePatientSelect(patient)}
                      className="btn btn-outline"
                    >
                      <span className="btn-icon">📜</span> View History
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Treatments View (history display)
  const TreatmentsView = () => (
    <div className="page-container">
      <div className="page-header">
        <div className="header-content">
          <div className="header-nav">
            <button onClick={handleBackToPatients} className="back-btn">⬅️</button>
            <div className="header-info">
              <h1 className="page-title">Patient History</h1>
              <p className="page-subtitle">
                {selectedPatient?.patient_name} • Dr. {selectedDoctor?.doctor_name}
              </p>
            </div>
          </div>
          <div className="header-actions">
            <button onClick={() => openModal("treatment")} className="btn btn-accent-orange">
              ➕ Add Treatment
            </button>
            <button onClick={handleLogout} className="btn btn-outline">
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      <div className="page-content">
        {error && <div className="error-alert">{error}</div>}
        {loading ? (
          <div className="loading-container"><div className="loading-spinner"></div></div>
        ) : treatments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3 className="empty-title">No History Found</h3>
            <p className="empty-description">Add the first treatment record for this patient.</p>
          </div>
        ) : (
          <div className="treatment-list">
            {treatments.map((t) => (
              <div key={t.id} className="treatment-item">
                <div className="treatment-header">
                  <div className="treatment-icon">📋</div>
                  <div className="treatment-details">
                    <h3 className="treatment-diagnosis">{t.diagnosis}</h3>
                    <p className="treatment-meta">📅 {new Date(t.date).toLocaleDateString()}</p>
                    <p className="treatment-meta">👨‍⚕️ {t.doctors?.doctor_name}</p>
                  </div>
                </div>
                <div className="treatment-summary">
                  <h3 className="treatment-encrypted data">{t.encryspted_data}</h3>
                  <p>{t.treatment_summary}</p>
                  {t.report_url && (
                    <a href={t.report_url} target="_blank" rel="noopener noreferrer">
                      📄 View Report
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
  
  return (
    <div className="app-container">
      <style>{style}</style>
      {currentView === 'login' && <LoginView />}
      {currentView === 'departments' && <DepartmentsView />}
      {currentView === 'doctors' && <DoctorsView />}
      {currentView === 'patients' && <PatientsView />}
      {currentView === 'treatments' && <TreatmentsView />}
      <ModalContent />
      <ConfirmModal 
        isOpen={confirmModal.isOpen} 
        message={confirmModal.message}
        onConfirm={() => confirmModal.onConfirm()}
        onCancel={() => setConfirmModal({ ...confirmModal, isOpen: false })}
      />
    </div>
  );
}
