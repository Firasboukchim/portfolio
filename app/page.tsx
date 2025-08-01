"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Languages,
  Code,
  Database,
  GraduationCap,
  Briefcase,
  FolderOpen,
  Award,
  User,
  Download,
} from "lucide-react"
import { ContactModal } from "@/components/contact-modal"
import { LanguageSwitcher } from "@/components/language-switcher"
import { translations, type Language } from "@/lib/translations"

// Add this import at the top with other imports
// Note: jsPDF will be imported dynamically in the function to avoid SSR issues

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("en")
  const t = translations[language]

  const technicalSkills = [
    {
      category: language === "en" ? "Languages" : language === "fr" ? "Langages" : "لغات البرمجة",
      items: ["JavaScript", "Python", "Java"],
    },
    {
      category:
        language === "en"
          ? "Frameworks/Technologies"
          : language === "fr"
            ? "Frameworks/Technologies"
            : "الأطر والتقنيات",
      items: ["React", "Node.js", "Express.js", "MongoDB"],
    },
    {
      category: language === "en" ? "Tools" : language === "fr" ? "Outils" : "الأدوات",
      items: ["Git", "Power BI", "SQL"],
    },
    {
      category: language === "en" ? "Data Analysis" : language === "fr" ? "Analyse de données" : "تحليل البيانات",
      items: [
        language === "en" ? "Data Processing" : language === "fr" ? "Traitement de données" : "معالجة البيانات",
        language === "en" ? "Automated Reporting" : language === "fr" ? "Reporting automatisé" : "التقارير الآلية",
        language === "en"
          ? "Interactive Visualization"
          : language === "fr"
            ? "Visualisation interactive"
            : "التصور التفاعلي",
      ],
    },
  ]

  const personalSkills = [
    language === "en" ? "Analytical Mindset" : language === "fr" ? "Esprit analytique" : "عقلية تحليلية",
    language === "en" ? "Adaptability" : language === "fr" ? "Adaptabilité" : "القدرة على التكيف",
    language === "en" ? "Teamwork" : language === "fr" ? "Travail en équipe" : "العمل الجماعي",
  ]

  const projects = [
    {
      title:
        language === "en"
          ? "Online Technical Skills Assessment Platform for Recruitment"
          : language === "fr"
            ? "Plateforme d'évaluation technique en ligne pour le recrutement"
            : "منصة تقييم المهارات التقنية عبر الإنترنت للتوظيف",
      year: "2024",
      description:
        language === "en"
          ? "AI-integrated platform for technical evaluation with automated analysis and report generation"
          : language === "fr"
            ? "Plateforme intégrée à l'IA pour l'évaluation technique avec analyse automatique et génération de rapports"
            : "منصة متكاملة مع الذكاء الاصطناعي للتقييم التقني مع التحليل الآلي وإنتاج التقارير",
      type: language === "en" ? "Web Platform" : language === "fr" ? "Plateforme Web" : "منصة ويب",
      technologies: ["React", "Node.js", "AI Integration", "MongoDB"],
      highlights: [
        language === "en"
          ? "AI-powered assessment"
          : language === "fr"
            ? "Évaluation alimentée par l'IA"
            : "تقييم مدعوم بالذكاء الاصطناعي",
        language === "en" ? "Automated reporting" : language === "fr" ? "Reporting automatisé" : "تقارير آلية",
        language === "en"
          ? "Real-time evaluation"
          : language === "fr"
            ? "Évaluation en temps réel"
            : "تقييم في الوقت الفعلي",
      ],
      category: "web",
    },
    {
      title:
        language === "en"
          ? "Iron Body Mahdia Gym Management System"
          : language === "fr"
            ? "Système de gestion pour la salle de sport Iron Body Mahdia"
            : "نظام إدارة صالة الألعاب الرياضية Iron Body المهدية",
      year: "2024",
      description:
        language === "en"
          ? "Complete management system for gym operations and member tracking"
          : language === "fr"
            ? "Système de gestion complet pour les opérations de gym et le suivi des membres"
            : "نظام إدارة شامل لعمليات الصالة الرياضية وتتبع الأعضاء",
      type: language === "en" ? "Management System" : language === "fr" ? "Système de gestion" : "نظام إدارة",
      technologies: ["JavaScript", "Express.js", "MongoDB", "React"],
      highlights: [
        language === "en" ? "Member management" : language === "fr" ? "Gestion des membres" : "إدارة الأعضاء",
        language === "en" ? "Payment tracking" : language === "fr" ? "Suivi des paiements" : "تتبع المدفوعات",
        language === "en"
          ? "Equipment monitoring"
          : language === "fr"
            ? "Surveillance des équipements"
            : "مراقبة المعدات",
      ],
      category: "web",
    },
    {
      title:
        language === "en"
          ? "Heart Disease Analysis Dashboard"
          : language === "fr"
            ? "Tableau de bord d'analyse des maladies cardiaques"
            : "لوحة تحليل أمراض القلب",
      year: "2024",
      description:
        language === "en"
          ? "Comprehensive medical data analysis dashboard revealing critical insights into patient survival rates and risk factors. Analyzed 194 patient records with 68.04% survival rate, identifying key correlations between age groups, gender, and comorbidities like smoking, hypertension, anemia, and diabetes."
          : language === "fr"
            ? "Tableau de bord d'analyse de données médicales complètes révélant des insights critiques sur les taux de survie des patients et les facteurs de risque. Analysé 194 dossiers de patients avec un taux de survie de 68,04%, identifiant les corrélations clés entre les groupes d'âge, le sexe et les comorbidités comme le tabagisme, l'hypertension, l'anémie et le diabète."
            : "لوحة تحليل بيانات طبية شاملة تكشف رؤى مهمة حول معدلات بقاء المرضى وعوامل الخطر. تم تحليل 194 سجل مريض بمعدل بقاء 68.04%، وتحديد الارتباطات الرئيسية بين الفئات العمرية والجنس والأمراض المصاحبة مثل التدخين وارتفاع ضغط الدم وفقر الدم والسكري.",
      type:
        language === "en" ? "Healthcare Analytics" : language === "fr" ? "Analyse de santé" : "تحليلات الرعاية الصحية",
      technologies: [
        "Power BI",
        "SQL",
        language === "en" ? "Statistical Analysis" : language === "fr" ? "Analyse statistique" : "التحليل الإحصائي",
        language === "en" ? "Data Visualization" : language === "fr" ? "Visualisation de données" : "تصور البيانات",
      ],
      highlights: [
        language === "en"
          ? "132 survivors analyzed"
          : language === "fr"
            ? "132 survivants analysés"
            : "تم تحليل 132 ناجي",
        language === "en"
          ? "Age-based survival patterns"
          : language === "fr"
            ? "Modèles de survie basés sur l'âge"
            : "أنماط البقاء حسب العمر",
        language === "en"
          ? "Risk factor correlation"
          : language === "fr"
            ? "Corrélation des facteurs de risque"
            : "ارتباط عوامل الخطر",
        language === "en"
          ? "Gender-based insights"
          : language === "fr"
            ? "Insights basés sur le sexe"
            : "رؤى حسب الجنس",
      ],
      category: "analytics",
      image: "/images/heart-disease-dashboard.png",
      metrics: [
        language === "en" ? "68.04% Survival Rate" : language === "fr" ? "68,04% Taux de survie" : "معدل البقاء 68.04%",
        language === "en" ? "194 Total Patients" : language === "fr" ? "194 Patients au total" : "194 مريض إجمالي",
        language === "en"
          ? "5 Risk Factors Analyzed"
          : language === "fr"
            ? "5 Facteurs de risque analysés"
            : "تم تحليل 5 عوامل خطر",
        language === "en"
          ? "4 Age Groups Segmented"
          : language === "fr"
            ? "4 Groupes d'âge segmentés"
            : "4 فئات عمرية مقسمة",
      ],
    },
    {
      title:
        language === "en"
          ? "Tunis Stock Exchange Analysis"
          : language === "fr"
            ? "Analyse de la Bourse de Tunis"
            : "تحليل بورصة تونس",
      year: "2024",
      description:
        language === "en"
          ? "In-depth financial market analysis of Tunisian companies performance, tracking dividend yields, annual gains/losses, and market trends. Identified top performers with detailed ranking system showing companies like STA leading with 10.75% dividend yield and comprehensive loss analysis of 679.30K annual losses across the market."
          : language === "fr"
            ? "Analyse approfondie du marché financier de la performance des entreprises tunisiennes, suivi des rendements de dividendes, gains/pertes annuels et tendances du marché. Identification des meilleurs performeurs avec un système de classement détaillé montrant des entreprises comme STA en tête avec 10,75% de rendement de dividende et une analyse complète des pertes de 679,30K de pertes annuelles sur le marché."
            : "تحليل متعمق للسوق المالي لأداء الشركات التونسية، وتتبع عوائد الأرباح والمكاسب/الخسائر السنوية واتجاهات السوق. تم تحديد أفضل الأداءات مع نظام ترتيب مفصل يُظهر شركات مثل STA في المقدمة بعائد أرباح 10.75% وتحليل شامل للخسائر بقيمة 679.30 ألف خسائر سنوية عبر السوق.",
      type: language === "en" ? "Financial Analytics" : language === "fr" ? "Analyse financière" : "التحليلات المالية",
      technologies: [
        "Power BI",
        language === "en" ? "Financial Modeling" : language === "fr" ? "Modélisation financière" : "النمذجة المالية",
        language === "en" ? "Market Analysis" : language === "fr" ? "Analyse de marché" : "تحليل السوق",
        language === "en"
          ? "French Language Data"
          : language === "fr"
            ? "Données en français"
            : "بيانات باللغة الفرنسية",
      ],
      highlights: [
        language === "en"
          ? "679.30K Annual Loss Tracking"
          : language === "fr"
            ? "Suivi des pertes annuelles de 679,30K"
            : "تتبع الخسائر السنوية 679.30 ألف",
        language === "en"
          ? "11.67% Average Dividend Yield"
          : language === "fr"
            ? "11,67% Rendement moyen des dividendes"
            : "متوسط عائد الأرباح 11.67%",
        language === "en"
          ? "Top 10 Company Rankings"
          : language === "fr"
            ? "Classement des 10 meilleures entreprises"
            : "ترتيب أفضل 10 شركات",
        language === "en"
          ? "Multi-metric Performance Analysis"
          : language === "fr"
            ? "Analyse de performance multi-métriques"
            : "تحليل الأداء متعدد المقاييس",
      ],
      category: "analytics",
      image: "/images/tunis-stock-dashboard.png",
      metrics: [
        language === "en"
          ? "10+ Companies Analyzed"
          : language === "fr"
            ? "10+ Entreprises analysées"
            : "تم تحليل أكثر من 10 شركات",
        language === "en"
          ? "11.67% Dividend Yield"
          : language === "fr"
            ? "11,67% Rendement des dividendes"
            : "عائد الأرباح 11.67%",
        language === "en" ? "1.61M Annual Gains" : language === "fr" ? "1,61M Gains annuels" : "مكاسب سنوية 1.61 مليون",
        language === "en"
          ? "Multi-year Trend Analysis"
          : language === "fr"
            ? "Analyse des tendances pluriannuelles"
            : "تحليل الاتجاهات متعدد السنوات",
      ],
    },
    {
      title:
        language === "en"
          ? "Company Advanced Sales Analytics"
          : language === "fr"
            ? "Analyses avancées des ventes d'entreprise"
            : "تحليلات المبيعات المتقدمة للشركة",
      year: "2024",
      description:
        language === "en"
          ? "Sophisticated sales performance dashboard analyzing Plant Co.'s 2023 operations across multiple dimensions. Tracked 555.66K in year-to-date sales with detailed geographic performance analysis, monthly trends, and account profitability segmentation. Revealed key insights into product performance across Indoor, Landscape, and Outdoor categories with 0.40 GP% optimization opportunities."
          : language === "fr"
            ? "Tableau de bord sophistiqué de performance des ventes analysant les opérations 2023 de Plant Co. à travers plusieurs dimensions. Suivi de 555,66K de ventes cumulées avec une analyse détaillée de la performance géographique, des tendances mensuelles et de la segmentation de la rentabilité des comptes. Révélation d'insights clés sur la performance des produits dans les catégories Intérieur, Paysage et Extérieur avec des opportunités d'optimisation de 0,40 GP%."
            : "لوحة أداء مبيعات متطورة تحلل عمليات Plant Co. لعام 2023 عبر أبعاد متعددة. تتبع 555.66 ألف في المبيعات حتى تاريخه مع تحليل مفصل للأداء الجغرافي والاتجاهات الشهرية وتقسيم ربحية الحسابات. كشف رؤى رئيسية حول أداء المنتجات عبر فئات الداخلي والمناظر الطبيعية والخارجي مع فرص تحسين 0.40 GP%.",
      type:
        language === "en" ? "Business Intelligence" : language === "fr" ? "Intelligence d'affaires" : "ذكاء الأعمال",
      technologies: [
        "Power BI",
        language === "en" ? "Sales Analytics" : language === "fr" ? "Analyse des ventes" : "تحليلات المبيعات",
        language === "en" ? "Geographic Analysis" : language === "fr" ? "Analyse géographique" : "التحليل الجغرافي",
        language === "en" ? "Performance Metrics" : language === "fr" ? "Métriques de performance" : "مقاييس الأداء",
      ],
      highlights: [
        language === "en"
          ? "555.66K YTD Sales"
          : language === "fr"
            ? "555,66K Ventes cumulées"
            : "مبيعات حتى تاريخه 555.66 ألف",
        language === "en" ? "Multi-country Analysis" : language === "fr" ? "Analyse multi-pays" : "تحليل متعدد البلدان",
        language === "en"
          ? "Product Category Insights"
          : language === "fr"
            ? "Insights des catégories de produits"
            : "رؤى فئات المنتجات",
        language === "en"
          ? "Profitability Segmentation"
          : language === "fr"
            ? "Segmentation de la rentabilité"
            : "تقسيم الربحية",
      ],
      category: "analytics",
      image: "/images/sales-analysis-dashboard.png",
      metrics: [
        language === "en"
          ? "555.66K Sales Volume"
          : language === "fr"
            ? "555,66K Volume des ventes"
            : "حجم المبيعات 555.66 ألف",
        language === "en"
          ? "17.05K YTD Growth"
          : language === "fr"
            ? "17,05K Croissance cumulée"
            : "نمو حتى تاريخه 17.05 ألف",
        language === "en"
          ? "10+ Countries Analyzed"
          : language === "fr"
            ? "10+ Pays analysés"
            : "تم تحليل أكثر من 10 دول",
        language === "en" ? "3 Product Categories" : language === "fr" ? "3 Catégories de produits" : "3 فئات منتجات",
      ],
    },
  ]

  const handleDownloadCV = async () => {
    // Import jsPDF dynamically to avoid SSR issues
    const { jsPDF } = await import("jspdf")

    const doc = new jsPDF()

    // Set font
    doc.setFont("helvetica")

    // Header - Name and Title
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.text("BOUKHCHIM", 20, 25)
    doc.text("FIRAS", 20, 35)

    doc.setFontSize(14)
    doc.setFont("helvetica", "normal")
    doc.text("Junior Data Analyst /Développeur web", 20, 45)

    // Contact Information Box (Right side)
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")

    // Age
    doc.text("Âge", 140, 25)
    doc.setFont("helvetica", "normal")
    doc.text("22 ans", 140, 30)

    // Email
    doc.setFont("helvetica", "bold")
    doc.text("E-mail", 140, 40)
    doc.setFont("helvetica", "normal")
    doc.text("boukchimf@gmail.com", 140, 45)

    // Mobile
    doc.setFont("helvetica", "bold")
    doc.text("Mobile", 140, 55)
    doc.setFont("helvetica", "normal")
    doc.text("+216 27619298", 140, 60)

    // Address
    doc.setFont("helvetica", "bold")
    doc.text("Adresse", 140, 70)
    doc.setFont("helvetica", "normal")
    doc.text("Elmay, Djerba mednine", 140, 75)

    // Languages
    doc.setFont("helvetica", "bold")
    doc.text("Langue", 140, 85)
    doc.setFont("helvetica", "normal")
    doc.text("Arabe,Français, Anglais", 140, 90)

    // Left Column - Skills
    let yPos = 65

    // Technical Skills
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("COMPÉTENCES", 20, yPos)
    doc.text("TECHNIQUES", 20, yPos + 5)

    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    yPos += 15
    doc.text("• Langages: JavaScript, Python,", 20, yPos)
    doc.text("  Java", 20, yPos + 4)
    yPos += 12
    doc.text("• Frameworks/Technos : React,", 20, yPos)
    doc.text("  Node.js, Express.js, MongoDB", 20, yPos + 4)
    yPos += 12
    doc.text("• Outils: Git, Power BI, SQL", 20, yPos)
    yPos += 8
    doc.text("• Analyse de données :", 20, yPos)
    doc.text("  Traitement de données,", 20, yPos + 4)
    doc.text("  reporting automatisé,", 20, yPos + 8)
    doc.text("  visualisation interactive", 20, yPos + 12)

    // Certifications
    yPos += 25
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("CERTIFICATIONS", 20, yPos)

    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    yPos += 10
    doc.text("• Data Science - Métier", 20, yPos)
    doc.text("  d'Analyste de Données by", 20, yPos + 4)
    doc.text("  Microsoft & LinkedIn Learning", 20, yPos + 8)

    // Personal Skills
    yPos += 20
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("COMPÉTENCES", 20, yPos)
    doc.text("PERSONNELLES", 20, yPos + 5)

    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    yPos += 15
    doc.text("• Esprit analytique", 20, yPos)
    doc.text("• Adaptabilité", 20, yPos + 5)
    doc.text("• Travail en équipe", 20, yPos + 10)

    // Right Column - Main Content
    let rightYPos = 105

    // Professional Objective
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("OBJECTIF PROFESSIONNEL", 105, rightYPos)

    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    rightYPos += 10
    const objectiveText =
      "Étudiant en Master spécialisé en Data Science et Business Analytics, passionné par les technologies informatiques. Je cherche à mettre à profit mes compétences en développement web, analyse de données et visualisation dans un environnement stimulant et innovant."
    const splitObjective = doc.splitTextToSize(objectiveText, 85)
    doc.text(splitObjective, 105, rightYPos)

    // Education
    rightYPos += 35
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("ÉDUCATION", 105, rightYPos)

    rightYPos += 10
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("L'intitulé du diplôme", 105, rightYPos)
    doc.setFont("helvetica", "normal")
    rightYPos += 5
    doc.text("Licence en Informatique de Gestion", 105, rightYPos)
    rightYPos += 4
    doc.text("Institut Supérieur d'Informatique Mahdia – 2021-2024", 105, rightYPos)

    rightYPos += 12
    doc.setFont("helvetica", "bold")
    doc.text("L'intitulé du diplôme", 105, rightYPos)
    doc.setFont("helvetica", "normal")
    rightYPos += 5
    doc.text("Master en Data Science et Business Analytics", 105, rightYPos)
    rightYPos += 4
    doc.text("Université Virtuelle de Tunis (UVT) – En ligne", 105, rightYPos)
    rightYPos += 4
    doc.text("Depuis 2024", 105, rightYPos)

    // Professional Experience
    rightYPos += 15
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("EXPÉRIENCES PROFESSIONNELLES", 105, rightYPos)

    rightYPos += 10
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Stagiaire en Développement Web – DigitalCook Tunisia", 105, rightYPos)
    doc.setFont("helvetica", "normal")
    rightYPos += 5
    doc.text("Janvier 2024 – Mai 2024", 105, rightYPos)

    doc.setFontSize(9)
    rightYPos += 8
    doc.text("• Création d'une plateforme d'évaluation technique", 105, rightYPos)
    doc.text("  intégrant l'IA", 105, rightYPos + 4)
    rightYPos += 12
    doc.text("• Développement de modules d'analyse automatique et", 105, rightYPos)
    doc.text("  génération de rapports", 105, rightYPos + 4)
    rightYPos += 12
    doc.text("• Participation à toutes les étapes du cycle de", 105, rightYPos)
    doc.text("  développement: conception, implémentation, tests", 105, rightYPos + 4)

    // Projects
    rightYPos += 15
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("Projets Réalisés", 105, rightYPos)

    rightYPos += 10
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("• Plateformes & Applications", 105, rightYPos)

    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    rightYPos += 6
    doc.text("Online Technical Skills Assessment Platform for", 105, rightYPos)
    doc.text('Recruitment" – 2024', 105, rightYPos + 4)
    rightYPos += 12
    doc.text("• Système de gestion pour la salle de sport Iron Body", 105, rightYPos)
    doc.text("  Mahdia", 105, rightYPos + 4)

    rightYPos += 12
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")
    doc.text("Projets d'analyse de données et Power BI", 105, rightYPos)

    doc.setFontSize(9)
    doc.setFont("helvetica", "normal")
    rightYPos += 6
    doc.text("• Heart Disease Analysis Dashboard", 105, rightYPos)
    rightYPos += 5
    doc.text("• Analyse des actions de la Bourse de Tunis", 105, rightYPos)
    rightYPos += 5
    doc.text("• Company Advanced Sales Analyses", 105, rightYPos)

    // Save the PDF
    doc.save("Firas_Boukhchim_CV.pdf")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Language Switcher - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher currentLanguage={language} onLanguageChange={setLanguage} />
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">{t.name}</h1>
            <p className="text-xl mb-6 text-blue-100">{t.title}</p>
            <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{t.age}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>boukchimf@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+216 27619298</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Elmay, Djerba Mednine</span>
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" size="lg" onClick={handleDownloadCV}>
                <Download className="w-4 h-4 mr-2" />
                {t.downloadCV}
              </Button>
              <ContactModal
                language={language}
                trigger={
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    {t.contactMe}
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <User className="w-8 h-8 text-blue-600" />
                {t.professionalObjective}
              </h2>
            </div>
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed text-center">{t.aboutText}</p>
                <div className="flex items-center justify-center gap-2 mt-6">
                  <Languages className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-600">{t.languages}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <Code className="w-8 h-8 text-blue-600" />
                {t.skillsExpertise}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Technical Skills */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-600" />
                    {t.technicalSkills}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {technicalSkills.map((skillGroup, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-800 mb-2">{skillGroup.category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="bg-blue-100 text-blue-800">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Personal Skills & Certifications */}
              <div className="space-y-6">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-purple-600" />
                      {t.personalSkills}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {personalSkills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="border-purple-200 text-purple-700">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-green-600" />
                      {t.certifications}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <h4 className="font-semibold">{t.certificationText}</h4>
                        <p className="text-sm text-gray-600">{t.certificationProvider}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                {t.education}
              </h2>
            </div>

            <div className="space-y-6">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <GraduationCap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{t.masterDegree}</h3>
                      <p className="text-gray-600 mb-1">{t.masterSchool}</p>
                      <p className="text-sm text-blue-600 font-medium">{t.masterPeriod}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <GraduationCap className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{t.bachelorDegree}</h3>
                      <p className="text-gray-600 mb-1">{t.bachelorSchool}</p>
                      <p className="text-sm text-purple-600 font-medium">{t.bachelorPeriod}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                <Briefcase className="w-8 h-8 text-blue-600" />
                {t.professionalExperience}
              </h2>
            </div>

            <Card className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Briefcase className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{t.internTitle}</h3>
                    <p className="text-gray-600 mb-2">{t.internCompany}</p>
                    <p className="text-sm text-green-600 font-medium mb-4">{t.internPeriod}</p>

                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span>
                          {language === "en"
                            ? "Created a technical assessment platform integrating AI"
                            : language === "fr"
                              ? "Création d'une plateforme d'évaluation technique intégrant l'IA"
                              : "إنشاء منصة تقييم تقني متكاملة مع الذكاء الاصطناعي"}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span>
                          {language === "en"
                            ? "Developed automatic analysis modules and report generation"
                            : language === "fr"
                              ? "Développement de modules d'analyse automatique et génération de rapports"
                              : "تطوير وحدات التحليل الآلي وإنتاج التقارير"}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span>
                          {language === "en"
                            ? "Participated in all development cycle stages: design, implementation, testing"
                            : language === "fr"
                              ? "Participation à toutes les étapes du cycle de développement: conception, implémentation, tests"
                              : "المشاركة في جميع مراحل دورة التطوير: التصميم والتنفيذ والاختبار"}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 flex items-center justify-center gap-3">
                <FolderOpen className="w-10 h-10 text-blue-600" />
                {t.featuredProjects}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t.projectsSubtitle}</p>
            </div>

            {/* Analytics Projects */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center text-gray-800">📊 {t.dataAnalytics}</h3>
              <div className="grid lg:grid-cols-1 gap-8">
                {projects
                  .filter((project) => project.category === "analytics")
                  .map((project, index) => (
                    <Card
                      key={index}
                      className="shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden bg-white border-0"
                    >
                      <div className="grid lg:grid-cols-2 gap-0">
                        {/* Project Image */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 p-6 flex items-center justify-center">
                          <img
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            className="w-full h-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                          />
                        </div>

                        {/* Project Details */}
                        <div className="p-8">
                          <div className="flex items-center justify-between mb-4">
                            <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-1">
                              {project.type}
                            </Badge>
                            <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                              {project.year}
                            </span>
                          </div>

                          <h4 className="text-2xl font-bold mb-4 text-gray-800">{project.title}</h4>
                          <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                          {/* Key Metrics */}
                          <div className="mb-6">
                            <h5 className="font-semibold text-gray-800 mb-3">📈 {t.keyMetrics}</h5>
                            <div className="grid grid-cols-2 gap-3">
                              {project.metrics?.map((metric, metricIndex) => (
                                <div
                                  key={metricIndex}
                                  className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg"
                                >
                                  <span className="text-sm font-medium text-blue-800">{metric}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Technologies */}
                          <div className="mb-6">
                            <h5 className="font-semibold text-gray-800 mb-3">🛠️ {t.technologiesUsed}</h5>
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map((tech, techIndex) => (
                                <Badge key={techIndex} variant="secondary" className="bg-purple-100 text-purple-800">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {/* Highlights */}
                          <div>
                            <h5 className="font-semibold text-gray-800 mb-3">✨ {t.projectHighlights}</h5>
                            <ul className="space-y-2">
                              {project.highlights.map((highlight, highlightIndex) => (
                                <li key={highlightIndex} className="flex items-start gap-2 text-gray-600">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                  <span className="text-sm">{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
              </div>
            </div>

            {/* Web Development Projects */}
            <div>
              <h3 className="text-2xl font-bold mb-8 text-center text-gray-800">💻 {t.webDevelopment}</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {projects
                  .filter((project) => project.category === "web")
                  .map((project, index) => (
                    <Card
                      key={index}
                      className="shadow-xl hover:shadow-2xl transition-all duration-300 bg-white border-0 overflow-hidden"
                    >
                      <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2"></div>
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between mb-3">
                          <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                            {project.type}
                          </Badge>
                          <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            {project.year}
                          </span>
                        </div>
                        <CardTitle className="text-xl text-gray-800">{project.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                        {/* Technologies */}
                        <div className="mb-4">
                          <h5 className="font-semibold text-gray-800 mb-2 text-sm">{t.technologiesUsed}</h5>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge
                                key={techIndex}
                                variant="secondary"
                                className="bg-green-100 text-green-800 text-xs"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Highlights */}
                        <div>
                          <h5 className="font-semibold text-gray-800 mb-2 text-sm">{t.keyFeatures}</h5>
                          <ul className="space-y-1">
                            {project.highlights.map((highlight, highlightIndex) => (
                              <li key={highlightIndex} className="flex items-start gap-2 text-gray-600">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-sm">{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">{t.workTogether}</h2>
            <p className="text-xl mb-8 text-blue-100">{t.workTogetherSubtitle}</p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center">
                <Mail className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">{t.email}</h3>
                <p className="text-blue-100">boukchimf@gmail.com</p>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">{t.phone}</h3>
                <p className="text-blue-100">+216 27619298</p>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-8 h-8 mb-2" />
                <h3 className="font-semibold mb-1">{t.location}</h3>
                <p className="text-blue-100">Elmay, Djerba Mednine</p>
              </div>
            </div>

            <ContactModal
              language={language}
              trigger={
                <Button size="lg" variant="secondary">
                  <Mail className="w-4 h-4 mr-2" />
                  {t.getInTouch}
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-400">{t.footerText}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
