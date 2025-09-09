// src/services/surgiSafeService.js
import { supabase } from './supabaseClient';

/**
 * Fetch patient by Aadhaar number
 */
export const fetchPatientByAadhaar = async (aadhaar) => {
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .eq('aadhaar', aadhaar)
    .single();

  if (error) throw error;
  return data;
};

/**
 * Add a new visit for a patient
 */
export const addVisit = async (aadhaar, visitData) => {
  const { data, error } = await supabase
    .from('visits')
    .insert([{ patient_aadhaar: aadhaar, ...visitData }]);

  if (error) throw error;
  return data;
};
