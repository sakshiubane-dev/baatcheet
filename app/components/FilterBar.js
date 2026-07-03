import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

const FilterBar = ({ filter, setFilter, colors }) => {
  const filters = [
    { id: "all", label: "All" },
    { id: "read", label: "Read" },
    { id: "unread", label: "Unread" }
  ]
  
  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.sliderContainer, { backgroundColor: colors.cardBg || "#f0f0f0" }]}>
        {filters.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.filterOption,
              filter === item.id && [styles.activeFilter, { backgroundColor: colors.primary }]
            ]}
            onPress={() => setFilter(item.id)}
          >
            <Text 
              style={[
                styles.filterText, 
                { color: filter === item.id ? "#FFFFFF" : colors.textSecondary }
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  sliderContainer: {
    flexDirection: "row",
    borderRadius: 24,
    padding: 4,
  },
  filterOption: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  activeFilter: {
    backgroundColor: "#6366F1",
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
  }
})

export default FilterBar