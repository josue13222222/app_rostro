import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import {
  Smile,
  Calendar,
  Users,
  Sparkles,
  TrendingUp,
  AlertCircle,
} from 'lucide-react-native';
import { getLatestAnalysis } from '@/services/analysisService';
import type { Analysis } from '@/types/analysis';

export default function ResultsScreen() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  useEffect(() => {
    loadLatestAnalysis();
  }, []);

  const loadLatestAnalysis = async () => {
    const latest = await getLatestAnalysis();
    setAnalysis(latest);
  };

  if (!analysis) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Resultados</Text>
        </View>
        <View style={styles.emptyContainer}>
          <AlertCircle size={64} color="#9CA3AF" strokeWidth={1.5} />
          <Text style={styles.emptyTitle}>No hay análisis disponible</Text>
          <Text style={styles.emptyMessage}>
            Toma una foto en la pestaña de Análisis para ver los resultados
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Resultados del Análisis</Text>
        <Text style={styles.headerSubtitle}>
          {new Date(analysis.createdAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <Smile size={24} color="#3B82F6" strokeWidth={2} />
              </View>
              <Text style={styles.cardTitle}>Estado de Ánimo</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.resultValue}>{analysis.mood.emotion}</Text>
              <Text style={styles.resultDescription}>
                {analysis.mood.description}
              </Text>
              <View style={styles.confidenceBar}>
                <View
                  style={[
                    styles.confidenceFill,
                    { width: `${analysis.mood.confidence}%` },
                  ]}
                />
              </View>
              <Text style={styles.confidenceText}>
                Confianza: {analysis.mood.confidence}%
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <Calendar size={24} color="#10B981" strokeWidth={2} />
              </View>
              <Text style={styles.cardTitle}>Edad Aproximada</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.resultValue}>
                {analysis.age.range} años
              </Text>
              <Text style={styles.resultDescription}>
                Rango estimado basado en características faciales
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <Users size={24} color="#8B5CF6" strokeWidth={2} />
              </View>
              <Text style={styles.cardTitle}>Sexo</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.resultValue}>{analysis.gender.type}</Text>
              <View style={styles.confidenceBar}>
                <View
                  style={[
                    styles.confidenceFill,
                    { width: `${analysis.gender.confidence}%` },
                  ]}
                />
              </View>
              <Text style={styles.confidenceText}>
                Confianza: {analysis.gender.confidence}%
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <Sparkles size={24} color="#F59E0B" strokeWidth={2} />
              </View>
              <Text style={styles.cardTitle}>Análisis de la Piel</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.resultValue}>{analysis.skin.condition}</Text>
              <Text style={styles.resultDescription}>
                {analysis.skin.description}
              </Text>
            </View>
          </View>

          <View style={[styles.card, styles.recommendationsCard]}>
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <TrendingUp size={24} color="#EF4444" strokeWidth={2} />
              </View>
              <Text style={styles.cardTitle}>Recomendaciones</Text>
            </View>
            <View style={styles.cardContent}>
              {analysis.recommendations.map((rec, index) => (
                <View key={index} style={styles.recommendationItem}>
                  <View style={styles.recommendationDot} />
                  <Text style={styles.recommendationText}>{rec}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  cardContent: {
    gap: 8,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  resultDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  confidenceBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginTop: 8,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 4,
  },
  confidenceText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  recommendationsCard: {
    marginBottom: 40,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  recommendationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3B82F6',
    marginTop: 6,
    marginRight: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
