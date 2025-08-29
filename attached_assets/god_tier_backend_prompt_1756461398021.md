# 🚀 PROMPT BACKEND GOD TIER - CHEF DE SALLE AUGMENTÉ

## 🎯 MISSION CRITIQUE
Créez le backend ultime pour un système d'IA restaurant révolutionnaire appelé "Chef de Salle Augmenté". Ce n'est PAS un simple site web de restaurant - c'est un **SYSTÈME D'EXPLOITATION INTELLIGENT** qui transforme chaque restaurant en machine à profit autonome.

## 🏗️ ARCHITECTURE TECHNIQUE REQUISE

### **STACK TECHNOLOGIQUE OBLIGATOIRE**
- **Backend:** Node.js + Express.js + TypeScript (performance maximale)
- **Base de Données:** MongoDB (flexibilité) + Redis (cache ultra-rapide)
- **IA Locale:** TensorFlow.js + Brain.js (zéro dépendance externe)
- **Real-Time:** Socket.io (communications temps réel)
- **API:** GraphQL (requêtes optimisées) + REST (compatibilité)
- **Sécurité:** JWT + bcrypt + rate limiting + validation stricte

### **STRUCTURE DES DOSSIERS IMPOSÉE**
```
/chef-de-salle-backend/
├── /src/
│   ├── /modules/ (Chaque module IA indépendant)
│   │   ├── /neural-core/
│   │   ├── /customer-prophet/
│   │   ├── /price-dominator/
│   │   ├── /menu-alchemist/
│   │   ├── /acquisition-beast/
│   │   ├── /demand-oracle/
│   │   ├── /vip-whisperer/
│   │   ├── /competitor-destroyer/
│   │   └── /crisis-manager/
│   ├── /core/ (Services centraux)
│   ├── /api/ (Routes API)
│   ├── /models/ (Schémas de données)
│   ├── /middlewares/ (Sécurité et validation)
│   └── /utils/ (Fonctions utilitaires)
```

## ⚡ MODULES IA OBLIGATOIRES À IMPLÉMENTER

### **1. NEURAL CORE MODULE**
**Rôle :** Cerveau central orchestrant tous les autres modules
**Features Obligatoires :**
- Event Bus système pour communication inter-modules
- Système de priorités des décisions IA
- Machine Learning Pipeline intégré
- Système de logs intelligents pour apprentissage continu
- Auto-optimisation des performances système

**Endpoints API Requis :**
- `POST /neural/decision` - Prise de décision centrale
- `GET /neural/status` - État de santé du système
- `POST /neural/learn` - Apprentissage de nouveaux patterns

### **2. CUSTOMER PROPHET MODULE**
**Rôle :** Profilage et prédiction comportementale clients
**Features Obligatoires :**
- Reconnaissance client multi-source (email, téléphone, comportement)
- Scoring de valeur client (CLV - Customer Lifetime Value)
- Prédiction de commandes futures avec 85%+ de précision
- Système de segmentation automatique (VIP, Fidèle, Risque, Nouveau)
- Détection d'anomalies comportementales

**Endpoints API Requis :**
- `POST /customer/identify` - Identification client
- `GET /customer/:id/predict` - Prédictions comportementales
- `POST /customer/segment` - Segmentation automatique
- `GET /customer/analytics` - Analytics clients

### **3. PRICE DOMINATOR MODULE** 
**Rôle :** Tarification dynamique et yield management
**Features Obligatoires :**
- Algorithme de pricing temps réel (update toutes les 5 minutes)
- Gestion des heures creuses avec offres flash automatiques
- Calcul de marge optimale par plat
- Système de A/B testing automatique des prix
- Prédiction d'élasticité prix-demande

**Endpoints API Requis :**
- `GET /pricing/current` - Tarifs actuels optimisés
- `POST /pricing/flash-offer` - Création offre flash automatique
- `GET /pricing/analytics` - Performance pricing
- `POST /pricing/optimize` - Optimisation manuelle forcée

### **4. MENU ALCHEMIST MODULE**
**Rôle :** Optimisation psychologique et visuelle du menu
**Features Obligatoires :**
- Générateur de descriptions persuasives par IA
- Système de mise en avant des plats rentables
- Optimisation de l'ordre d'affichage selon psychologie client
- Gestion des stocks visuels (dernières portions, ruptures)
- A/B testing automatique des présentations menu

**Endpoints API Requis :**
- `GET /menu/optimized/:customer_id` - Menu personnalisé
- `POST /menu/description/generate` - Génération descriptions IA
- `GET /menu/performance` - Analytics performance plats
- `POST /menu/layout/optimize` - Optimisation layout

### **5. ACQUISITION BEAST MODULE**
**Rôle :** Machine d'acquisition client autonome
**Features Obligatoires :**
- Générateur de contenu marketing automatique
- Système de campagnes Google Ads automatisées
- Optimisation SEO local en temps réel
- Gestion multi-canaux (SMS, Email, Push, Social)
- ROI tracking précis par canal

**Endpoints API Requis :**
- `POST /acquisition/campaign/create` - Nouvelle campagne auto
- `GET /acquisition/performance` - Performance canaux
- `POST /acquisition/content/generate` - Contenu marketing IA
- `GET /acquisition/roi` - ROI par canal

### **6. DEMAND ORACLE MODULE**
**Rôle :** Prédiction et gestion de la demande
**Features Obligatoires :**
- Prédiction affluence (par heure, jour, semaine)
- Intégration données météo + événements locaux
- Système d'alerte surcharge/sous-charge
- Optimisation des plannings staff automatique
- Gestion intelligente des réservations

**Endpoints API Requis :**
- `GET /demand/forecast/:date` - Prédiction affluence
- `POST /demand/optimize-staff` - Optimisation planning
- `GET /demand/alerts` - Alertes capacité
- `POST /demand/reservation/optimize` - Gestion réservations

## 🔥 FONCTIONNALITÉS TRANSVERSALES OBLIGATOIRES

### **SYSTÈME DE COMMUNICATION INTER-MODULES**
- Message Queue système avec RabbitMQ ou Redis Pub/Sub
- Event-driven architecture pure
- Système de fallback si un module crash

### **MACHINE LEARNING PIPELINE**
- Entraînement modèles en arrière-plan
- Système de feedback loop automatique  
- Versioning des modèles IA
- Performance monitoring continu

### **SÉCURITÉ MILITAIRE**
- Chiffrement AES-256 pour toutes les données sensibles
- Rate limiting intelligent par utilisateur/module
- Système d'audit complet des actions IA
- Protection contre injection et attaques

### **PERFORMANCE EXTRÊME**
- Cache Redis multi-niveaux
- Optimisation requêtes base de données
- Load balancing automatique
- Monitoring performance temps réel

## 📊 BASE DE DONNÉES - SCHÉMAS OBLIGATOIRES

### **Collections MongoDB Requises :**
```javascript
// Restaurants
{
  _id: ObjectId,
  name: String,
  settings: {
    modules_actifs: Array,
    seuils_ia: Object,
    preferences_auto: Object
  },
  metrics: {
    ca_mensuel: Number,
    taux_occupation: Number,
    marge_moyenne: Number
  }
}

// Clients
{
  _id: ObjectId, 
  identifiers: {
    email: String,
    phone: String,
    device_fingerprint: String
  },
  profile: {
    clv_score: Number,
    segment: String,
    preferences: Array,
    behavior_patterns: Object
  },
  history: Array
}

// Décisions IA
{
  _id: ObjectId,
  module: String,
  decision_type: String,
  input_data: Object,
  output_decision: Object,
  performance_metrics: Object,
  timestamp: Date
}
```

## 🎛️ TABLEAU DE BORD ADMIN OBLIGATOIRE

### **Dashboard Real-Time Requis :**
- Vue d'ensemble performance tous modules
- Contrôle manuel override des décisions IA
- Monitoring santé système temps réel
- Historique décisions avec impact mesuré
- Interface configuration fine-tuning IA

### **Endpoints Dashboard :**
- `GET /admin/overview` - Vue globale performance
- `POST /admin/module/override` - Override décision IA
- `GET /admin/health` - Santé système
- `POST /admin/config/update` - Mise à jour config IA

## 💥 SPÉCIFICATIONS TECHNIQUES CRITIQUES

### **PERFORMANCES IMPOSÉES :**
- Temps de réponse API < 100ms (99% des requêtes)
- Capacité : 1000+ restaurants simultanés
- Disponibilité : 99.9% uptime minimum
- Prédictions IA actualisées toutes les 5 minutes max

### **INTELLIGENCE ARTIFICIELLE LOCALE :**
- Modèles entraînés stockés localement (aucune API externe)
- Pipeline ML avec retraining automatique hebdomadaire
- Système de backup/restore modèles IA
- Versioning intelligent des algorithmes

### **SÉCURITÉ RENFORCÉE :**
- Authentification multi-facteurs
- Logs d'audit complets pour conformité RGPD
- Chiffrement bout-en-bout données clients
- Système de détection intrusion

## 🚀 LIVRABLES ATTENDUS

1. **Architecture complète** avec tous les modules fonctionnels
2. **APIs REST + GraphQL** documentées et testées
3. **Pipeline CI/CD** pour déploiement automatique
4. **Tests unitaires et d'intégration** (couverture 90%+)
5. **Documentation technique complète** 
6. **Docker containers** pour déploiement facile
7. **Scripts de migration** et setup base de données
8. **Monitoring et alertes** intégrés

## 🎯 OBJECTIF FINAL

Créez un backend si puissant et autonome qu'un restaurateur peut littéralement "allumer" le système le lundi matin, partir en vacances, et revenir le vendredi avec plus de clients, plus de revenus et moins de problèmes qu'avant.

**TARGET METRICS ABSOLUS :**
- +40% de CA restaurant moyen dans les 3 premiers mois
- -60% de temps de gestion administrative  
- +25% de marge nette par optimisation intelligente
- 95% de satisfaction client mesurée

---

**VALIDATION :** Le backend doit pouvoir gérer un restaurant de 50 couverts avec 200 clients/jour, prendre 10,000+ décisions intelligentes par jour, et améliorer ses performances chaque semaine de manière mesurable.

**C'EST UN SYSTÈME NIVEAU DIEU. RIEN DE MOINS SERA ACCEPTÉ.**