import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useEffect, useState } from 'react';
import { Clock, Smile, Calendar, Users, Trash2 } from 'lucide-react-native';
import { getAllAnalyses, deleteAnalysis } from '@/services/analysisService';
import type { Analysis } from '@/types/analysis';

export default function HistoryScreen() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAnalyses();
  }, []);

  const loadAnalyses = async () => {
    const data = await getAllAnalyses();
    setAnalyses(data);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAnalyses();
    setRefreshing(false);
  };

  const handleDelete = async (id: string) => {
    await deleteAnalysis(id);
    await loadAnalyses();
  };

  const renderItem = ({ item }: { item: Analysis }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.dateContainer}>
          <Clock size={16} color="#6B7280" strokeWidth={2} />
          <Text style={styles.dateText}>
            {new Date(item.createdAt).toLocaleDateString('es-ES', {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => handleDelete(item.id)}
          style={styles.deleteButton}>
          <Trash2 size={18} color="#EF4444" strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.resultRow}>
          <View style={styles.resultIcon}>
            <Smile size={20} color="#3B82F6" strokeWidth={2} />
          </View>
          <View style={styles.resultInfo}>
            <Text style={styles.resultLabel}>Estado de ánimo</Text>
            <Text style={styles.resultValue}>{item.mood.emotion}</Text>
          </View>
        </View>

        <View style={styles.resultRow}>
          <View style={styles.resultIcon}>
            <Calendar size={20} color="#10B981" strokeWidth={2} />
          </View>
          <View style={styles.resultInfo}>
            <Text style={styles.resultLabel}>Edad</Text>
            <Text style={styles.resultValue}>{item.age.range} años</Text>
          </View>
        </View>

        <View style={styles.resultRow}>
          <View style={styles.resultIcon}>
            <Users size={20} color="#8B5CF6" strokeWidth={2} />
          </View>
          <View style={styles.resultInfo}>
            <Text style={styles.resultLabel}>Sexo</Text>
            <Text style={styles.resultValue}>{item.gender.type}</Text>
          </View>
        </View>

        <View style={styles.skinInfo}>
          <Text style={styles.skinLabel}>Condición de la piel:</Text>
          <Text style={styles.skinValue}>{item.skin.condition}</Text>
        </View>
      </View>
    </View>
  );

  if (analyses.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Historial</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Clock size={64} color="#9CA3AF" strokeWidth={1.5} />
          <Text style={styles.emptyTitle}>Sin historial</Text>
          <Text style={styles.emptyMessage}>
            Tus análisis anteriores aparecerán aquí
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Historial</Text>
        <Text style={styles.headerSubtitle}>
          {analyses.length} análisis realizados
        </Text>
      </View>
      <FlatList
        data={analyses}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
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
  listContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  deleteButton: {
    padding: 4,
  },
  cardContent: {
    gap: 12,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  resultIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultInfo: {
    flex: 1,
  },
  resultLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  skinInfo: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  skinLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  skinValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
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
  },
});
