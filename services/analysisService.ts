import { supabase } from '@/lib/supabase';
import type { Analysis } from '@/types/analysis';

export async function saveAnalysis(analysis: Analysis): Promise<void> {
  const { error } = await supabase.from('face_analyses').insert({
    mood_emotion: analysis.mood.emotion,
    mood_description: analysis.mood.description,
    mood_confidence: analysis.mood.confidence,
    age_range: analysis.age.range,
    gender_type: analysis.gender.type,
    gender_confidence: analysis.gender.confidence,
    skin_condition: analysis.skin.condition,
    skin_description: analysis.skin.description,
    recommendations: analysis.recommendations,
  });

  if (error) {
    console.error('Error saving analysis:', error);
    throw error;
  }
}

export async function getLatestAnalysis(): Promise<Analysis | null> {
  const { data, error } = await supabase
    .from('face_analyses')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('Error fetching latest analysis:', error);
    return null;
  }

  if (!data) {
    return null;
  }

  return mapDbToAnalysis(data);
}

export async function getAllAnalyses(): Promise<Analysis[]> {
  const { data, error } = await supabase
    .from('face_analyses')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching analyses:', error);
    return [];
  }

  return data.map(mapDbToAnalysis);
}

export async function deleteAnalysis(id: string): Promise<void> {
  const { error } = await supabase.from('face_analyses').delete().eq('id', id);

  if (error) {
    console.error('Error deleting analysis:', error);
    throw error;
  }
}

function mapDbToAnalysis(data: any): Analysis {
  return {
    id: data.id,
    mood: {
      emotion: data.mood_emotion,
      description: data.mood_description,
      confidence: data.mood_confidence,
    },
    age: {
      range: data.age_range,
    },
    gender: {
      type: data.gender_type,
      confidence: data.gender_confidence,
    },
    skin: {
      condition: data.skin_condition,
      description: data.skin_description,
    },
    recommendations: data.recommendations,
    createdAt: data.created_at,
  };
}
