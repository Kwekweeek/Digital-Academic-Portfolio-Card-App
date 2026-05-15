import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        {/* HERO IMAGE */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images/me.png')}
            style={styles.profileImage}
            resizeMode="cover"
          />

          {/* Glass gradient overlay */}
          <LinearGradient
            colors={['rgba(187, 187, 187, 0.18)', 'transparent']}
            start={{ x: 0, y: 1 }}
            end={{ x: 0, y: 0 }}
            style={styles.scrim}
          />

          {/* Name + bio overlaid on image */}
          <View style={styles.overlay}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>Gerald Valiente</Text>
              <View style={styles.verified}>
                <Text style={styles.verifiedTick}>✓</Text>
              </View>
            </View>
            <Text style={styles.bio}>
              BS Computer Engineering — passionate about UI design and
              electronics systems.
            </Text>
          </View>
        </View>

        {/* STATS ROW */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <View style={styles.statVal}>
              <Image
                source={require('../assets/images/react-logo.png')}
                style={styles.statImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.statLabel}>React Native</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.stat}>
            <Image
              source={require('../assets/images/Arduino_Logo.png')}
              style={styles.statImage}
              resizeMode="contain"
            />
            <Text style={styles.statLabel}>Arduino</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.stat}>
            <Image
              source={require('../assets/images/CSS_HTML_LOGO.png')}
              style={styles.statImage}
              resizeMode="contain"
            />
            <Text style={styles.statLabel}>HTML & CSS</Text>
          </View>
        </View>

        {/* FOOTER — CTA + Bookmark */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push('/portfolio')}
          >
            <Text style={styles.ctaIcon}>📕</Text>
            <Text style={styles.ctaText}>View Portfolio</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bookmarkButton}>
            <Text style={styles.bookmarkIcon}>🔖</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafffa',
  },

  // ── Card ──────────────────────────────────────────────
  card: {
    width: 340,
    backgroundColor: '#2a4530',
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },

  // ── Hero image ────────────────────────────────────────
  imageContainer: {
    width: '100%',
    height: 630,
    position: 'relative',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  overlay: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 5,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.3,
  },
  verified: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#1d9bf0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifiedTick: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  bio: {
    fontSize: 13,
    color: '#ccc',
    lineHeight: 19,
  },

  // ── Stats ─────────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statImage: {
    width: 28,
    height: 28,
  },
  star: {
    color: '#f59e0b',
    fontSize: 16,
  },
  statNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    marginTop: 3,
  },
  divider: {
    width: 0.5,
    height: 28,
    backgroundColor: '#333',
  },

  // ── Footer ────────────────────────────────────────────
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingBottom: 20,
  },
  ctaButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#fff',
    borderRadius: 40,
    paddingVertical: 14,
  },
  ctaIcon: {
    fontSize: 15,
    color: '#111',
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  bookmarkButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkIcon: {
    fontSize: 18,
  },
});