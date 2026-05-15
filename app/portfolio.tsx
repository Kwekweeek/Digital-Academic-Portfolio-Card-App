import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';



const TABS = ['EXPERIENCE', 'CERTIFICATES & LICENSES', 'REVIEWS (3)'];

const experience = [
  {
    role: 'React Native Developer',
    company: 'Freelance / Personal Projects',
    period: '2022 - Present',
    desc: 'Built mobile UIs and Arduino-integrated apps.',
  },
  {
    role: 'UI/UX Design Intern',
    company: 'Campus Tech Lab',
    period: '2023',
    desc: 'Designed attendance monitoring and productivity tools.',
  },
  {
    role: 'Arduino Project Lead',
    company: 'BS Computer Engineering Program',
    period: '2022',
    desc: 'Smart Door Lock System with LCD, keypad, and servo motor.',
  },
];

const certificates = [
  { name: 'React Native Workshop Certificate', period: '2023' },
  { name: 'Arduino Programming Fundamentals', period: '2022 - 2023' },
  { name: 'UI/UX Design Essentials (Figma)', period: '2023' },
  { name: 'C++ Programming Certification', period: '2021 - 2022' },
];

const achievements = [
  { name: "Dean's Lister", period: '2022 - 2023' },
  { name: 'Best Capstone Project Nominee', period: '2023' },
];

const reviews = [
  {
    author: 'Prof. Santos',
    text: 'Gerald consistently delivers clean, well-structured code. A standout student.',
    rating: 5,
  },
  {
    author: 'Peer Review — Mark R.',
    text: 'Great collaborator and fast learner in every group project.',
    rating: 5,
  },
  {
    author: 'Industry Mentor — IT Dept.',
    text: 'Strong fundamentals in both hardware and mobile development.',
    rating: 4,
  },
];

const skills = [
  'React Native',
  'Arduino Programming',
  'UI/UX Design',
  'C++ Programming',
  'JavaScript',
  'Figma',
];

function SectionLabel({ children }: { children: string }) {
  return <Text style={styles.sectionLabel}>{children}</Text>;
}

function StarRow({ rating }: { rating: number }) {
  return (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Text key={s} style={s <= rating ? styles.starFilled : styles.starEmpty}>
          ★
        </Text>
      ))}
    </View>
  );
}

export default function PortfolioScreen() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <View style={styles.outerContainer}>
      {/* Hero Header */}
      <View style={styles.hero}>
        <Image
           source={require('../assets/images/mepf.png')}
             style={styles.avatar}
          />

        <Text style={styles.name}>Gerald Valiente</Text>

        <View style={styles.titlesRow}>
          {['Computer Engineer', 'React Native Dev', 'UI/UX Designer'].map((t) => (
            <Text key={t} style={styles.titleTag}>
              {t}
            </Text>
          ))}
        </View>

        <View style={styles.ratingRow}>
          <Text style={styles.star}>★</Text>
          <Text style={styles.ratingText}>4.8</Text>
          <Text style={styles.ratingCount}>(82)</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>TOP CHOICE</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* EXPERIENCE */}
        {activeTab === 0 && (
          <View>
            <SectionLabel>EXPERIENCE</SectionLabel>
            {experience.map((exp, i) => (
              <View key={i}>
                <Text style={styles.itemTitle}>{exp.role}</Text>
                <Text style={styles.itemSubtitle}>{exp.company}</Text>
                <Text style={styles.itemPeriod}>{exp.period}</Text>
                <Text style={styles.itemDesc}>{exp.desc}</Text>
                {i < experience.length - 1 && <View style={styles.divider} />}
              </View>
            ))}

            <SectionLabel>SKILLS</SectionLabel>
            <View style={styles.skillsRow}>
              {skills.map((s) => (
                <View key={s} style={styles.skillChip}>
                  <Text style={styles.skillChipText}>{s}</Text>
                </View>
              ))}
            </View>

            <SectionLabel>PROJECTS</SectionLabel>
            <View style={styles.projectCard}>
              <Text style={styles.projectTitle}>Smart Door Lock System</Text>
              <Text style={styles.projectDesc}>
                Arduino-based password door lock with LCD, keypad, and servo motor.
              </Text>
            </View>
            <View style={styles.projectCard}>
              <Text style={styles.projectTitle}>Attendance Monitoring App</Text>
              <Text style={styles.projectDesc}>
                Mobile UI design for digital attendance tracking.
              </Text>
            </View>
          </View>
        )}

        {/* CERTIFICATES & LICENSES */}
        {activeTab === 1 && (
          <View>
            <SectionLabel>CERTIFICATES</SectionLabel>
            {certificates.map((cert, i) => (
              <View key={i}>
                <Text style={styles.itemTitle}>{cert.name}</Text>
                <Text style={styles.itemPeriod}>{cert.period}</Text>
                {i < certificates.length - 1 && <View style={styles.divider} />}
              </View>
            ))}

            <SectionLabel>ACHIEVEMENTS</SectionLabel>
            {achievements.map((a, i) => (
              <View key={i}>
                <Text style={styles.itemTitle}>{a.name}</Text>
                <Text style={styles.itemPeriod}>{a.period}</Text>
              </View>
            ))}
          </View>
        )}

        {/* REVIEWS */}
        {activeTab === 2 && (
          <View>
            <SectionLabel>REVIEWS</SectionLabel>
            {reviews.map((rev, i) => (
              <View key={i} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewAuthor}>{rev.author}</Text>
                  <StarRow rating={rev.rating} />
                </View>
                <Text style={styles.reviewText}>{rev.text}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Back Button */}
        <Link href="/" style={styles.button}>
          <Text style={styles.buttonText}>Back to Home</Text>
        </Link>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomName}>Gerald Valiente</Text>
          <Text style={styles.bottomStatus}>Available</Text>
        </View>
        <View style={styles.chatBtn}>
          <Text style={styles.chatIcon}>💬</Text>
        </View>
      </View>
    </View>
  );
}

const GREEN_DARK = '#1e2e1e';
const GREEN_MID = '#2a4530';
const GREEN_ACCENT = '#7eba78';
const GREEN_BTN = '#3d6b3d';

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: GREEN_DARK,
  },

  // Hero
  hero: {
    backgroundColor: GREEN_MID,
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  avatar: {
  width: 110,
  height: 110,
  borderRadius: 55,
  backgroundColor: '#3a5c3a',
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 2,
  borderColor: 'rgba(255,255,255,0.15)',
  marginBottom: 14,
  overflow: 'hidden',  
},
  avatarText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 40,
    fontWeight: '700',
  },
  name: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  titlesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 12,
  },
  titleTag: {
    color: 'rgba(180,220,180,0.85)',
    fontSize: 12,
    fontWeight: '500',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  star: {
    color: '#f5a623',
    fontSize: 16,
  },
  ratingText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  ratingCount: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 13,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  // Tabs
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1e2e1e',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: GREEN_ACCENT,
  },
  tabText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  tabTextActive: {
    color: GREEN_ACCENT,
  },

  // Scroll
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },

  // Section
  sectionLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 14,
    marginTop: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
    marginVertical: 16,
  },

  // List items
  itemTitle: {
    color: '#e8e8e8',
    fontSize: 15,
    fontWeight: '600',
  },
  itemSubtitle: {
    color: GREEN_ACCENT,
    fontSize: 13,
    marginTop: 2,
  },
  itemPeriod: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 12,
    marginTop: 2,
    marginBottom: 6,
  },
  itemDesc: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 13,
    lineHeight: 20,
  },

  // Skills
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  skillChip: {
    backgroundColor: 'rgba(126,186,120,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(126,186,120,0.25)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  skillChipText: {
    color: '#a8d89e',
    fontSize: 12,
    fontWeight: '500',
  },

  // Projects
  projectCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  projectTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  projectDesc: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },

  // Reviews
  reviewCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewAuthor: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  starRow: {
    flexDirection: 'row',
    gap: 2,
  },
  starFilled: {
    color: '#f5a623',
    fontSize: 13,
  },
  starEmpty: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 13,
  },
  reviewText: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 13,
    lineHeight: 20,
  },

  // Button
  button: {
    backgroundColor: GREEN_BTN,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 28,
    textAlign: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  // Bottom Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: GREEN_BTN,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bottomName: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  bottomStatus: {
    color: 'rgba(180,255,180,0.8)',
    fontSize: 12,
    marginTop: 2,
  },
  chatBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatIcon: {
    fontSize: 18,
  },
});