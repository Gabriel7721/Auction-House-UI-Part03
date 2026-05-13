import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { authApi } from "../api/authApi";
import { getApiErrorMessage, isUnauthorizedError } from "../api/client";
import { AppButton } from "../components/AppButton";
import { AuctionCard } from "../components/AuctionCard";
import { Card } from "../components/Card";
import { LoadingState } from "../components/LoadingState";
import { Screen } from "../components/Screen";
import { darkColors } from "../constants/darkColors";
import { spacing } from "../constants/spacing";
import { typography } from "../constants/typography";
import { auctionSample } from "../sampleData/Auction";
import { User } from "../types/auth";
import { removeAuthTokens } from "../utils/auth";

export default function HomeScreen() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchMe = async () => {
      try {
        const currentUser = await authApi.me();

        if (mounted) {
          setUser(currentUser);
        }
      } catch (error: unknown) {
        if (isUnauthorizedError(error)) {
          await removeAuthTokens();

          Alert.alert("Phiên đăng nhập hết hạn", "Vui lòng đăng nhập lại.");
          router.replace("/login");

          return;
        }

        Alert.alert(
          "Lỗi",
          getApiErrorMessage(error, "Không thể lấy thông tin user."),
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void fetchMe();

    return () => {
      mounted = false;
    };
  }, [router]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      await removeAuthTokens();
      router.replace("/login");
    }
  };

  if (loading) {
    return (
      <Screen>
        <LoadingState message="Đang tải thông tin tài khoản..." />
      </Screen>
    );
  }

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Premium Mobile Auction</Text>
        <Text style={styles.title}>Auction House</Text>
        <Text style={styles.subtitle}>
          Discover live auctions, place secure bids, and track your favorite
          items.
        </Text>
      </View>

      <View style={styles.quickActions}>
        <Card style={styles.quickCard}>
          <Text style={styles.quickNumber}>24</Text>
          <Text style={styles.quickLabel}>Live Auctions</Text>
        </Card>

        <Card style={styles.quickCard}>
          <Text style={styles.quickNumber}>08</Text>
          <Text style={styles.quickLabel}>Ending Soon</Text>
        </Card>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Auction</Text>
        <Text style={styles.sectionLink}>View All</Text>
      </View>

      <Card style={styles.card}>
        <AuctionCard auction={auctionSample} />
      </Card>

      <AppButton title="Logout" onPress={handleLogout} variant="danger" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: darkColors.text,
    fontSize: typography.subheading,
    fontWeight: "900",
  },
  sectionLink: {
    color: darkColors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
  },

  quickActions: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  quickCard: {
    flex: 1,
  },
  quickNumber: {
    color: darkColors.text,
    fontSize: typography.heading,
    fontWeight: "900",
  },
  quickLabel: {
    color: darkColors.muted,
    fontSize: typography.caption,
    marginTop: spacing.xs,
  },
  eyebrow: {
    color: darkColors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },

  content: {
    justifyContent: "center",
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    color: darkColors.text,
    fontSize: typography.title,
    fontWeight: "900",
  },
  subtitle: {
    color: darkColors.muted,
    fontSize: typography.body,
    marginTop: spacing.sm,
  },
  card: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    color: darkColors.text,
    fontSize: typography.subheading,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },
  text: {
    color: darkColors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
});
