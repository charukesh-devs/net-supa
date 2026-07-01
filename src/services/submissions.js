import { supabase } from './supabaseClient';

function mapRow(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    mobile: row.mobile,
    department: row.department,
    address: row.address,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapPayload(payload) {
  return {
    full_name: payload.fullName.trim(),
    email: payload.email.trim(),
    mobile: payload.mobile.trim(),
    department: payload.department.trim(),
    address: payload.address.trim(),
  };
}

export async function getSubmissions() {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data.map(mapRow);
}

export async function getSubmission(id) {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function createSubmission(payload) {
  const { data, error } = await supabase
    .from('submissions')
    .insert(mapPayload(payload))
    .select()
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function updateSubmission(id, payload) {
  const { data, error } = await supabase
    .from('submissions')
    .update(mapPayload(payload))
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function deleteSubmission(id) {
  const { error } = await supabase.from('submissions').delete().eq('id', id);
  if (error) throw error;
  return { message: 'Record deleted successfully.' };
}
