import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import type { VehicleProfile } from '@/types';

const FUEL_TYPES: VehicleProfile['fuelType'][] = ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid'];

interface VehicleEditorModalProps {
  visible: boolean;
  vehicle: VehicleProfile;
  onClose: () => void;
  onSave: (vehicle: VehicleProfile) => void;
}

export function VehicleEditorModal({ visible, vehicle, onClose, onSave }: VehicleEditorModalProps) {
  const { colors } = useTheme();
  const [make, setMake] = useState(vehicle.make);
  const [model, setModel] = useState(vehicle.model);
  const [year, setYear] = useState(vehicle.year);
  const [plateNumber, setPlateNumber] = useState(vehicle.plateNumber);
  const [fuelType, setFuelType] = useState<VehicleProfile['fuelType']>(vehicle.fuelType);

  useEffect(() => {
    if (visible) {
      setMake(vehicle.make);
      setModel(vehicle.model);
      setYear(vehicle.year);
      setPlateNumber(vehicle.plateNumber);
      setFuelType(vehicle.fuelType);
    }
  }, [visible, vehicle]);

  const handleSave = () => {
    onSave({
      make: make.trim() || vehicle.make,
      model: model.trim() || vehicle.model,
      year: year.trim() || vehicle.year,
      plateNumber: plateNumber.trim().toUpperCase() || vehicle.plateNumber,
      fuelType
    });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[typography.title, { color: colors.text }]}>Vehicle Details</Text>
          <AppInput label="Make" value={make} onChangeText={setMake} placeholder="Hyundai" />
          <AppInput label="Model" value={model} onChangeText={setModel} placeholder="i20 Sportz" />
          <AppInput label="Year" value={year} onChangeText={setYear} keyboardType="number-pad" placeholder="2022" />
          <AppInput label="Plate Number" value={plateNumber} onChangeText={setPlateNumber} autoCapitalize="characters" />
          <Text style={[typography.caption, { color: colors.text }]}>Fuel Type</Text>
          <View style={styles.chips}>
            {FUEL_TYPES.map((ft) => {
              const active = fuelType === ft;
              return (
                <Pressable
                  key={ft}
                  onPress={() => setFuelType(ft)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.background,
                      borderColor: active ? colors.primary : colors.border
                    }
                  ]}
                >
                  <Text style={[typography.caption, { color: active ? '#FFFFFF' : colors.text }]}>{ft}</Text>
                </Pressable>
              );
            })}
          </View>
          <View style={styles.btnRow}>
            <AppButton title="Cancel" variant="ghost" onPress={onClose} style={{ flex: 1 }} />
            <AppButton title="Save Vehicle" onPress={handleSave} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderTopWidth: 1,
    padding: spacing.xl,
    gap: spacing.md
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs + 2, borderRadius: radius.pill, borderWidth: 1 },
  btnRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs }
});
