import type { DrugEntry } from '../../types';

export const GIT_IBD_PARASITIC_DRUGS: DrugEntry[] = [
  {
    id: 'sulfasalazine',
    genericName: 'Sulfasalazine',
    brandExamples: ['Salazopyrin', 'Azulfidine'],
    class: 'IBD — Aminosalicylate (5-ASA Prodrug) & RA csDMARD',
    systems: ['GIT', 'MSK'],
    block: 'GIT',
    isPrototype: true,
    summary:
      '1st-line mild–moderate UC & RA csDMARD (colonic azoreductase → topical 5-ASA + absorbed sulfapyridine); watch reversible oligospermia, G6PD haemolysis, ↓ folate, SJS & marrow suppression!',
    moaPD:
      'Prodrug linked by an azo bond cleaved in the colon by bacterial azoreductase into: (1) topical active 5-aminosalicylic acid (5-ASA — suppresses colonic COX/LOX & NF-κB inflammation in UC), and (2) systemically absorbed sulfapyridine (carrier responsible for RA immunomodulation AND most systemic ADRs!).',
    pk: {
      absorption: 'Poorly absorbed intact; cleaved in colon → 5-ASA acts locally (fecal), sulfapyridine absorbed systemically.',
      distribution: '5-ASA concentrates in colonic mucosa; sulfapyridine distributes systemically.',
      metabolism: 'Sulfapyridine undergoes hepatic NAT2 acetylation (fewer ADRs in rapid acetylators; higher toxicity in slow acetylators!).',
      elimination: '5-ASA in feces; acetylated sulfapyridine in urine (harmless orange-yellow urine!).',
      cypNotes: 'No CYP450 burden; inhibits intestinal folate absorption and mildly inhibits TPMT.',
      halfLife: '5–10 hours',
    },
    indications: [
      '1st-line induction and maintenance of remission in mild-to-moderate Ulcerative Colitis (UC)',
      'Rheumatoid Arthritis (csDMARD — especially safe in pregnancy with folate supplementation!)',
    ],
    adrs: {
      common: [
        'GI upset (nausea, dyspepsia, headache — mostly from sulfapyridine)',
        'Harmless orange-yellow discoloration of urine/skin/contact lenses',
        'Reversible male infertility / OLIGOSPERMIA (recovers ~2–3 months after stopping!)',
      ],
      redFlag: [
        'Bone marrow suppression (agranulocytosis, leukopenia, aplastic anaemia)',
        'Stevens-Johnson Syndrome (SJS/TEN) and sulfonamide hypersensitivity',
        'Acute haemolytic anaemia in G6PD deficiency, folate deficiency anaemia (supplement folate!), and interstitial nephritis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Azathioprine / 6-MP & Methotrexate',
        severity: 'moderate',
        mechanism: 'Mild TPMT inhibition and additive antifolate/myelosuppressive toxicity.',
        management: 'Supplement folic acid and monitor FBC closely.',
      },
      {
        interactingDrug: 'Digoxin / Oral Folate',
        severity: 'moderate',
        mechanism: 'Reduces GI absorption of digoxin and dietary folic acid.',
        management: 'Supplement folic acid daily and monitor digoxin levels.',
      },
    ],
    contraindications: [
      'Sulfonamide or salicylate hypersensitivity',
      'G6PD deficiency, acute porphyria, and intestinal/urinary obstruction',
    ],
    antidoteOrMonitoring:
      'Supplement Folic Acid daily; monitor FBC, LFTs, and renal profile; switch to Mesalazine if sulfapyridine ADRs limit UC therapy.',
    examPearl:
      'Sulfasalazine splits in the colon via bacterial azoreductase into 5-ASA (active in UC) + Sulfapyridine (causes ALL the toxicities: reversible oligospermia, G6PD haemolysis, ↓ folate, SJS, bone marrow suppression — worse in slow NAT2 acetylators)!',
    highYieldTags: ['5-ASA prodrug (azoreductase)', 'Reversible oligospermia', 'G6PD & ↓folate / SJS'],
  },
  {
    id: 'mesalazine',
    genericName: 'Mesalazine',
    brandExamples: ['Pentasa', 'Asacol', 'Salofalk'],
    class: 'IBD — Aminosalicylate (5-ASA)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Sulfapyridine-free pure topical 5-ASA for mild–moderate UC (pH/time-release oral or enema/suppository); far better tolerated than Sulfasalazine — monitor rare interstitial nephritis.',
    moaPD:
      'Delivers pure active 5-aminosalicylic acid (5-ASA) directly to inflamed colonic mucosa (inhibiting mucosal COX/LOX, IL-1/TNF-α, and NF-κB) WITHOUT the sulfapyridine moiety, dramatically minimizing systemic toxicity.',
    pk: {
      absorption: 'Formulated as pH-dependent or time-release tablets/granules or rectal suppositories/enemas for local colonic delivery (minimal systemic absorption).',
      distribution: 'Topical colonic epithelium.',
      metabolism: 'Local gut-wall and hepatic N-acetylation.',
      elimination: 'Primarily fecal (local) and renal (small absorbed fraction).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Variable by delayed-release formulation',
    },
    indications: [
      '1st-line induction and maintenance of mild-to-moderate Ulcerative Colitis (preferred over Sulfasalazine for superior tolerability; rectal for proctitis/distal UC)',
    ],
    adrs: {
      common: [
        'Generally very well tolerated; mild headache, nausea, or abdominal discomfort (NO oligospermia or sulfa rash!)',
      ],
      redFlag: [
        'Rare idiosyncratic interstitial nephritis / nephrotoxicity (monitor renal function!)',
        'Rare paradoxical acute worsening of colitis, pancreatitis, or pericarditis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Azathioprine / 6-MP / NSAIDs',
        severity: 'moderate',
        mechanism: 'Mild TPMT inhibition (leukopenia risk); additive nephrotoxicity with NSAIDs.',
        management: 'Monitor FBC and periodic serum creatinine.',
      },
    ],
    contraindications: [
      'Salicylate hypersensitivity and severe renal impairment',
    ],
    antidoteOrMonitoring:
      'Check baseline and periodic Renal Profile (creatinine/eGFR) to screen for rare interstitial nephritis.',
    examPearl:
      'Why is Mesalazine better tolerated than Sulfasalazine in UC? It removes the Sulfapyridine carrier — eliminating sulfa allergy, oligospermia, and G6PD haemolysis while preserving topical 5-ASA efficacy!',
    highYieldTags: ['Pure 5-ASA (no sulfa)', 'Mild–moderate UC', 'Watch rare nephritis'],
  },
  {
    id: 'prednisolone',
    genericName: 'Prednisolone',
    brandExamples: ['Deltacortril', 'Prelone'],
    class: 'IBD, Acute Gout, RA & Immunosuppressant — Glucocorticoid (Oral)',
    systems: ['GIT', 'MSK', 'HNL'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Active oral glucocorticoid for IBD flare INDUCTION ONLY (never maintenance!), acute gout/RA bridging, autoimmune diseases & transplants; give Ca + Vit D & ALWAYS taper!',
    moaPD:
      'Active glucocorticoid binding intracellular GR → GRE → induces lipocortin-1 (inhibits PLA2 → ↓ prostaglandins & leukotrienes) and suppresses IL-2, IFN-γ, TNF-α, COX-2, T-cell proliferation, and antibody synthesis (suppresses both CMI & humoral immunity).',
    pk: {
      absorption: 'Rapid and nearly complete oral bioavailability (>80%); does NOT require liver activation (unlike Prednisone!).',
      distribution: 'Bound to transcortin and albumin (~70–90%).',
      metabolism: 'Hepatic reduction and glucuronide/sulfate conjugation.',
      elimination: 'Renal excretion of inactive conjugates.',
      cypNotes: 'CYP3A4 substrate (Rifampicin/Phenytoin accelerate clearance).',
      halfLife: 'Plasma 2–4 h; biological tissue effect 18–36 hours (once-daily morning dosing)',
    },
    indications: [
      'Induction ONLY of remission in moderate-to-severe IBD (UC & Crohn’s) flares (NEVER long-term maintenance!)',
      'Acute gout flares (when NSAIDs/colchicine CI) & short-term RA bridging / flares',
      'Transplant rejection, autoimmune diseases (SLE, AIHA, ITP), asthma/allergy, leukaemia/lymphoma, and chemo antiemetic adjunct',
    ],
    adrs: {
      common: [
        'Short-term: hyperglycaemia, fluid retention, HTN, mood lability/insomnia, dyspepsia, increased infection risk',
      ],
      redFlag: [
        'Long-term: osteoporosis & fractures (co-prescribe Ca + Vit D ± bisphosphonate!), Cushingoid features, proximal myopathy, child growth retardation',
        'Peptic ulcer/GI bleed, cataracts/glaucoma, delayed wound healing, and HPA-axis suppression → ADRENAL CRISIS on abrupt stop (taper required!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs (Aspirin, Ibuprofen, Indomethacin)',
        severity: 'major',
        mechanism: 'Synergistic gastric mucosal injury → high upper GI bleed risk.',
        management: 'Avoid NSAIDs or co-prescribe a PPI.',
      },
      {
        interactingDrug: 'CYP3A4 Inducers (Rifampicin, Phenytoin)',
        severity: 'moderate',
        mechanism: 'Accelerates clearance, risking disease flare or adrenal crisis.',
        management: 'Monitor clinical response and increase dose if needed.',
      },
    ],
    contraindications: [
      'Untreated systemic fungal infections and live vaccines during high-dose immunosuppressive courses',
    ],
    antidoteOrMonitoring:
      'Give in the morning to mimic cortisol rhythm; co-prescribe Calcium + Vitamin D for courses > 3 months; ALWAYS taper courses > 2–3 weeks gradually!',
    examPearl:
      'High-yield IBD rule: Prednisolone is for flare INDUCTION ONLY — NEVER for maintenance (switch to 5-ASA, Azathioprine, or Biologics)! Always remember bone protection (Ca + Vit D) and gradual tapering to prevent adrenal crisis!',
    highYieldTags: ['IBD induction ONLY', 'Active oral steroid', 'Osteoporosis & HPA taper'],
  },
  {
    id: 'infliximab',
    genericName: 'Infliximab',
    brandExamples: ['Remicade', 'Remsima'],
    class: 'IBD & RA — Biologic (Anti-TNF-α Monoclonal Antibody)',
    systems: ['GIT', 'MSK'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'IV chimeric anti-TNF-α monoclonal antibody for moderate–severe UC/CD, fistulising Crohn’s & refractory RA; MANDATORY latent TB screening before starting!',
    moaPD:
      'Chimeric (human/murine) IgG1 monoclonal antibody that binds and neutralizes both soluble and transmembrane TNF-α → rapidly downregulates mucosal/synovial inflammation, heals fistulae, and halts erosive joint destruction.',
    pk: {
      absorption: 'IV infusion only (weeks 0, 2, 6, then every 8 weeks).',
      distribution: 'Primarily intravascular and inflamed mucosal/synovial tissue.',
      metabolism: 'Reticuloendothelial proteolytic degradation (often paired with MTX/Azathioprine to suppress anti-drug antibodies!).',
      elimination: 'Proteolytic clearance.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '8–10 days',
    },
    indications: [
      'Moderate-to-severe Ulcerative Colitis & Crohn’s disease, and 1st-line for FISTULISING Crohn’s disease (also IV rescue in acute severe UC)',
      'Moderate-to-severe Rheumatoid Arthritis refractory to csDMARDs (combined with Methotrexate)',
      'Ankylosing spondylitis, psoriatic arthritis, and severe plaque psoriasis',
    ],
    adrs: {
      common: [
        'Infusion reactions (fever, chills, urticaria — chimeric murine component!)',
        'Upper respiratory/sinus infections and headache',
      ],
      redFlag: [
        'REACTIVATION OF LATENT TUBERCULOSIS (mandatory Mantoux/IGRA + CXR screening before starting!)',
        'Serious opportunistic/bacterial infections and Hepatitis B reactivation',
        'Worsening NYHA III/IV heart failure, CNS demyelination (MS), drug-induced lupus, and rare hepatosplenic T-cell lymphoma',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Attenuated Vaccines (BCG, MMR, Yellow Fever)',
        severity: 'major',
        mechanism: 'Risk of disseminated vaccine-strain infection.',
        management: 'Strictly avoid live vaccines during anti-TNF therapy.',
      },
    ],
    contraindications: [
      'Active untreated Tuberculosis or serious active sepsis/abscess',
      'Moderate-to-severe heart failure (NYHA III/IV) and multiple sclerosis',
    ],
    antidoteOrMonitoring:
      'Mandatory pre-treatment TB screening (CXR + IGRA/Mantoux) and Hepatitis B serology; monitor during IV infusions for anaphylaxis/infusion reactions.',
    examPearl:
      'Infliximab = IV chimeric anti-TNF-α antibody ("-ximab") — superstar for fistulising Crohn’s disease, rescue severe UC, and refractory RA! #1 safety rule before ANY anti-TNF drug: SCREEN FOR LATENT TB!',
    highYieldTags: ['IV Anti-TNF-α prototype', 'Fistulising Crohn’s & RA', 'Mandatory TB screen'],
  },
  {
    id: 'adalimumab',
    genericName: 'Adalimumab',
    brandExamples: ['Humira'],
    class: 'IBD & RA — Biologic (Anti-TNF-α Monoclonal Antibody)',
    systems: ['GIT', 'MSK'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Fully human subcutaneous (SC) anti-TNF-α monoclonal antibody for moderate–severe IBD, fistulising Crohn’s & refractory RA; mandatory TB screening before starting.',
    moaPD:
      'Fully human IgG1 monoclonal antibody that binds and neutralizes TNF-α (lower immunogenicity than chimeric Infliximab), suppressing mucosal and synovial inflammation.',
    pk: {
      absorption: 'Subcutaneous (SC) self-injection every 2 weeks (~64% bioavailability).',
      distribution: 'Extracellular fluid and inflamed tissues.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Reticuloendothelial proteolysis.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~14 days (every 2 weeks SC)',
    },
    indications: [
      'Moderate-to-severe Ulcerative Colitis & Crohn’s disease (including fistulising Crohn’s)',
      'Moderate-to-severe Rheumatoid Arthritis refractory to csDMARDs',
      'Ankylosing spondylitis, psoriatic arthritis, hidradenitis suppurativa, and uveitis',
    ],
    adrs: {
      common: [
        'Local SC injection-site reactions (redness, itching, swelling)',
        'Upper respiratory tract infections',
      ],
      redFlag: [
        'Reactivation of latent Tuberculosis (mandatory screening prior to initiation!) and Hepatitis B reactivation',
        'Serious bacterial/opportunistic infections, demyelinating disease, and worsening NYHA III/IV HF',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Attenuated Vaccines',
        severity: 'major',
        mechanism: 'Risk of disseminated vaccine infection.',
        management: 'Avoid live vaccines during treatment.',
      },
    ],
    contraindications: [
      'Active untreated TB, active sepsis, and NYHA III/IV heart failure',
    ],
    antidoteOrMonitoring:
      'Mandatory TB (CXR + IGRA/Mantoux) and HBV screening before starting; rotate SC injection sites.',
    examPearl:
      'Adalimumab ("-umab" = fully human, SC every 2 weeks) vs Infliximab ("-ximab" = chimeric, IV infusion) — both neutralize TNF-α for IBD & RA and both require mandatory latent TB screening!',
    highYieldTags: ['SC fully human Anti-TNF', 'IBD & refractory RA', 'Mandatory TB screen'],
  },
  {
    id: 'golimumab',
    genericName: 'Golimumab',
    brandExamples: ['Simponi'],
    class: 'IBD — Biologic (Anti-TNF-α)',
    systems: ['GIT', 'MSK'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Monthly subcutaneous fully human anti-TNF-α monoclonal antibody for moderate–severe Ulcerative Colitis and inflammatory arthritis; requires TB screening.',
    moaPD:
      'Fully human monoclonal antibody binding soluble and transmembrane TNF-α to block inflammatory cytokine cascades.',
    pk: {
      absorption: 'Subcutaneous (SC) injection once monthly (~53% bioavailability).',
      distribution: 'Extracellular space.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Non-renal proteolysis.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~14 days (once monthly SC)',
    },
    indications: [
      'Moderate-to-severe Ulcerative Colitis (UC)',
      'Rheumatoid arthritis, psoriatic arthritis, and ankylosing spondylitis',
    ],
    adrs: {
      common: [
        'Injection-site reactions and upper respiratory infections',
      ],
      redFlag: [
        'Latent TB reactivation (screen prior to starting!), HBV reactivation, serious infections, and NYHA III/IV HF worsening',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Attenuated Vaccines',
        severity: 'major',
        mechanism: 'Disseminated infection risk.',
        management: 'Avoid live vaccines.',
      },
    ],
    contraindications: [
      'Active TB, serious active infection, and moderate-severe HF',
    ],
    antidoteOrMonitoring:
      'Baseline TB and HBV screening prior to first injection.',
    examPearl:
      'Golimumab is a once-monthly SC fully human anti-TNF-α biologic for moderate-severe UC — carries the exact same latent TB and infection precautions as Infliximab/Adalimumab.',
    highYieldTags: ['Monthly SC Anti-TNF', 'Moderate–severe UC', 'TB screening required'],
  },
  {
    id: 'vedolizumab',
    genericName: 'Vedolizumab',
    brandExamples: ['Entyvio'],
    class: 'IBD — Biologic (Anti-Integrin)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Gut-selective α4β7 integrin monoclonal antibody blocking lymphocyte homing ONLY into the GI tract; markedly lower systemic infection/PML risk in IBD!',
    moaPD:
      'Humanized monoclonal antibody selectively binding α4β7 integrin on gut-homing T lymphocytes, preventing adhesion to mucosal MAdCAM-1 → blocks leukocyte trafficking exclusively into inflamed GI mucosa without systemic immunosuppression.',
    pk: {
      absorption: 'IV infusion (or SC maintenance) every 8 weeks after induction.',
      distribution: 'Intravascular / gut-associated lymphoid tissue.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Non-renal proteolysis.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~25 days',
    },
    indications: [
      'Moderate-to-severe Ulcerative Colitis and Crohn’s disease (especially preferred in elderly or high-infection-risk patients!)',
    ],
    adrs: {
      common: [
        'Mild nasopharyngitis, headache, arthralgia, and nausea',
      ],
      redFlag: [
        'Infusion hypersensitivity reactions and enteric infections (far lower systemic infection & NO PML signal unlike non-selective Natalizumab!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Oral Vaccines',
        severity: 'moderate',
        mechanism: 'Blunted gut mucosal immune handling.',
        management: 'Avoid live vaccines during therapy.',
      },
    ],
    contraindications: [
      'Active severe gastrointestinal infection or serious hypersensitivity',
    ],
    antidoteOrMonitoring:
      'Monitor clinical mucosal remission and stool infectious workup during flares.',
    examPearl:
      'Vedolizumab targets GUT-SELECTIVE α4β7 integrin (blocking MAdCAM-1 binding) — giving targeted IBD control without systemic immunosuppression or CNS PML!',
    highYieldTags: ['Gut-selective α4β7', 'Anti-integrin (IBD)', 'Low systemic infection'],
  },
  {
    id: 'ustekinumab',
    genericName: 'Ustekinumab',
    brandExamples: ['Stelara'],
    class: 'IBD — Biologic (Anti-IL-12/23)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Monoclonal antibody targeting the shared p40 subunit of IL-12 & IL-23 for moderate–severe IBD (UC & Crohn’s) and psoriasis; watch infections & screen TB.',
    moaPD:
      'Fully human IgG1 monoclonal antibody binding the shared p40 protein subunit of both IL-12 and IL-23 → suppresses Th1 and Th17 inflammatory pathways driving IBD and psoriatic inflammation.',
    pk: {
      absorption: 'Single weight-based IV induction followed by SC maintenance every 8–12 weeks.',
      distribution: 'Extracellular space.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Non-renal proteolysis.',
      cypNotes: 'No direct CYP450 interactions.',
      halfLife: '~21 days',
    },
    indications: [
      'Moderate-to-severe Crohn’s disease and Ulcerative Colitis',
      'Moderate-to-severe plaque psoriasis and psoriatic arthritis',
    ],
    adrs: {
      common: [
        'Nasopharyngitis, headache, fatigue, and mild injection-site erythema',
      ],
      redFlag: [
        'Serious bacterial/opportunistic infections, TB reactivation (screen before starting!), and rare Posterior Reversible Encephalopathy Syndrome (PRES)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Attenuated Vaccines (especially BCG)',
        severity: 'major',
        mechanism: 'IL-12/23 blockade impairs mycobacterial immunity.',
        management: 'Avoid BCG and all live vaccines during and for 1 year around therapy.',
      },
    ],
    contraindications: [
      'Active untreated Tuberculosis or serious active infection',
    ],
    antidoteOrMonitoring:
      'Baseline TB screening before initiation; monitor for infections.',
    examPearl:
      'Ustekinumab blocks the shared p40 subunit of IL-12 and IL-23 (quieting Th1 & Th17 pathways) — key modern biologic for moderate-severe Crohn’s, UC, and psoriasis!',
    highYieldTags: ['Anti-IL-12/23 (p40)', 'Moderate–severe IBD', 'Screen TB'],
  },
  {
    id: 'ciprofloxacin',
    genericName: 'Ciprofloxacin',
    brandExamples: ['Ciproxin', 'Cipro'],
    class: 'IBD — Antibiotic (& Fluoroquinolone)',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Broad-spectrum Gram-negative DNA gyrase inhibitor used for Crohn’s fistula/abscess/post-op complications & UTIs; watch TENDON RUPTURE, QTc, CYP1A2, antacid chelation & CI in pregnancy/children!',
    moaPD:
      'Bactericidal fluoroquinolone inhibiting bacterial DNA gyrase (topoisomerase II) and topoisomerase IV, blocking DNA supercoiling and replication (excellent enteric Gram-negative & Pseudomonas activity).',
    pk: {
      absorption: 'High oral bioavailability (~70–80%); strongly CHELATED by antacids, Ca2+, Mg2+, Al3+, Fe2+, Zn2+!',
      distribution: 'Excellent tissue penetration into gut wall, prostate, bone, and urine.',
      metabolism: 'Partial hepatic metabolism (~15%).',
      elimination: 'Primarily renal excretion (~40–50% unchanged; adjust in CKD).',
      cypNotes: 'Potent CYP1A2 INHIBITOR — raises Theophylline and Warfarin levels!',
      halfLife: '3–5 hours (BD dosing)',
    },
    indications: [
      'Septic complications of Crohn’s disease: perianal fistula, intra-abdominal abscess, and post-op Crohn’s (often paired with Metronidazole)',
      'Complicated UTIs / pyelonephritis, severe bacterial gastroenteritis, and Pseudomonas infections',
    ],
    adrs: {
      common: [
        'Nausea, diarrhoea, dizziness, and photosensitivity rash',
      ],
      redFlag: [
        'Achilles TENDINITIS & TENDON RUPTURE (especially elderly > 60 y or concurrent corticosteroids!)',
        'Cartilage arthropathy in growing children / pregnancy, peripheral neuropathy, aortic aneurysm rupture, QTc prolongation, and C. difficile colitis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antacids (Al/Mg/Ca) / Oral Iron / Sucralfate / Dairy',
        severity: 'major',
        mechanism: 'Divalent/trivalent cations chelate ciprofloxacin → treatment failure!',
        management: 'Give Ciprofloxacin ≥2 hours BEFORE or ≥4–6 hours AFTER antacids/iron/calcium.',
      },
      {
        interactingDrug: 'Theophylline / Warfarin / Corticosteroids',
        severity: 'major',
        mechanism: 'CYP1A2 inhibition causes theophylline seizures/arrhythmias; steroids markedly boost tendon rupture risk.',
        management: 'Monitor INR/theophylline and warn patients to stop at first sign of Achilles heel pain!',
      },
    ],
    contraindications: [
      'Pregnancy, breastfeeding, and routine use in children (cartilage damage)',
      'History of fluoroquinolone tendon rupture or myasthenia gravis exacerbation',
    ],
    antidoteOrMonitoring:
      'Counsel to stop immediately if Achilles tendon pain/swelling occurs and space ≥2–4 h away from antacids/iron.',
    examPearl:
      'In IBD, Ciprofloxacin + Metronidazole is the classic antibiotic duo for perianal Crohn’s fistulae and abscesses! Remember its big traps: Achilles tendon rupture (worse with Prednisolone!), antacid/iron chelation, CYP1A2 (Theophylline), and CI in pregnancy/children!',
    highYieldTags: ['Crohn’s fistula/abscess', 'Tendon rupture (+ steroids)', 'Chelated by antacids/Fe'],
  },
  {
    id: 'clarithromycin',
    genericName: 'Clarithromycin',
    brandExamples: ['Klacid', 'Biaxin'],
    class: 'IBD — Antibiotic (& Macrolide)',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      '50S macrolide used in H. pylori triple therapy & Crohn’s infectious complications; POTENT CYP3A4 inhibitor (simvastatin rhabdomyolysis, warfarin, colchicine) & QTc prolonger!',
    moaPD:
      'Reversibly binds the 50S bacterial ribosomal subunit inhibiting translocation and protein synthesis (bacteriostatic; active against H. pylori, atypical respiratory pathogens, and mycobacteria).',
    pk: {
      absorption: 'Acid-stable oral absorption (~55%); food slightly enhances uptake.',
      distribution: 'High tissue and gastric mucosal penetration.',
      metabolism: 'Hepatic CYP3A4 conversion to active 14-hydroxyclarithromycin.',
      elimination: 'Renal (~30–40% unchanged — adjust in severe CKD) and biliary.',
      cypNotes:
        'POTENT CYP3A4 & P-gp INHIBITOR — dangerously spikes Simvastatin, Colchicine, Warfarin, Digoxin, Carbamazepine, Cyclosporine, and Domperidone!',
      halfLife: '3–7 hours (BD dosing)',
    },
    indications: [
      'Infectious complications of Crohn’s disease (fistula, abscess, post-op)',
      'Helicobacter pylori triple eradication therapy (PPI + Amoxicillin + Clarithromycin)',
      'Moderate-to-severe CAP (atypical coverage) and MAC infections',
    ],
    adrs: {
      common: [
        'Bitter metallic taste, nausea, diarrhoea, and abdominal discomfort',
      ],
      redFlag: [
        'QT interval prolongation and Torsades de Pointes',
        'Severe CYP3A4 DDI toxicities (Simvastatin rhabdomyolysis, Colchicine fatal pancytopenia, Warfarin bleed)',
        'Hepatotoxicity and C. difficile colitis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Simvastatin / Colchicine / Cisapride / Domperidone / Warfarin / Cyclosporine',
        severity: 'major',
        mechanism: 'Potent CYP3A4/P-gp inhibition causes fatal rhabdomyolysis, colchicine aplasia, Torsades, or bleeding.',
        management: 'HOLD Simvastatin during Clarithromycin courses; contraindicated with Cisapride/Domperidone/Colchicine (in CKD)!',
      },
    ],
    contraindications: [
      'History of QT prolongation/ventricular arrhythmias, severe hypokalaemia, or concurrent Simvastatin/Cisapride/Domperidone',
    ],
    antidoteOrMonitoring:
      'Always screen patient’s medication list for statins, warfarin, colchicine, and QT drugs before prescribing!',
    examPearl:
      'Clarithromycin (unlike Azithromycin!) is a POTENT CYP3A4 INHIBITOR — classic counter catch: HOLD Simvastatin while treating H. pylori or chest infection with Clarithromycin to prevent rhabdomyolysis!',
    highYieldTags: ['H. pylori & Crohn’s', 'Potent CYP3A4 inhibitor', 'Hold Simvastatin / QTc'],
  },
  {
    id: 'albendazole',
    genericName: 'Albendazole',
    brandExamples: ['Zentel', 'Albenza'],
    class: 'Anthelminthic — Benzimidazole',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Broad-spectrum β-tubulin inhibitor (active sulfoxide enters CNS; ↑ absorption with FATTY MEAL!) for nematodes, hydatid disease & neurocysticercosis; CI in 1st-trimester pregnancy & chronic liver disease!',
    moaPD:
      'Binds helminth β-tubulin → inhibits microtubule polymerization → blocks parasitic glucose uptake and depletes ATP → immobilization and slow parasite death (larvicidal, ovicidal, and vermicidal).',
    pk: {
      absorption: 'Poorly absorbed fasting — taking WITH A FATTY MEAL boosts systemic absorption ~5× (crucial for tissue cysts/neurocysticercosis; fasting for luminal worms)!',
      distribution: 'Active metabolite albendazole sulfoxide distributes widely into hydatid cysts and CROSSES BBB into CSF/CNS!',
      metabolism: 'Rapid hepatic first-pass oxidation to active albendazole sulfoxide.',
      elimination: 'Primarily biliary/fecal and renal.',
      cypNotes: 'Dexamethasone & Praziquantel raise active albendazole sulfoxide levels.',
      halfLife: '8–12 hours (albendazole sulfoxide)',
    },
    indications: [
      'Broad-spectrum intestinal nematodes: Ascaris lumbricoides, hookworms (Ancylostoma/Necator), Enterobius (pinworm), Trichuris (whipworm)',
      'Tissue helminths (DOC): hydatid disease (Echinococcus), neurocysticercosis (with steroids!), and cutaneous larva migrans',
    ],
    adrs: {
      common: [
        'Mild GI upset (nausea, abdominal pain) and headache (short courses very well tolerated)',
      ],
      redFlag: [
        'Prolonged high-dose therapy (hydatid/neurocysticercosis): HEPATOTOXICITY, BONE MARROW SUPPRESSION (pancytopenia/agranulocytosis), and reversible ALOPECIA',
        'Teratogenicity (embryotoxic in animals — CI in 1st-trimester pregnancy!)',
        'Seizures/cerebral oedema from dying CNS cysts in neurocysticercosis (ALWAYS co-give corticosteroids!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Dexamethasone / Praziquantel / Cimetidine',
        severity: 'minor',
        mechanism: 'Increases active albendazole sulfoxide plasma levels by ~50%.',
        management: 'Beneficial pairing with Dexamethasone in neurocysticercosis to prevent inflammatory brain oedema.',
      },
    ],
    contraindications: [
      '1st-trimester pregnancy (teratogenic)',
      'Chronic liver disease / cirrhosis (prolonged regimens)',
    ],
    antidoteOrMonitoring:
      'For prolonged tissue-cyst courses, monitor FBC and LFTs every 2 weeks; take WITH fatty meal for systemic/CNS cysts and pair with steroids in neurocysticercosis.',
    examPearl:
      'Albendazole vs Mebendazole: BOTH block helminth β-tubulin (↓ glucose/ATP), BUT Albendazole’s active sulfoxide crosses the BBB (treats neurocysticercosis & hydatid cysts — boost uptake 5× with a FATTY MEAL!), whereas Mebendazole is only ~10% absorbed (luminal worms only)!',
    highYieldTags: ['β-tubulin inhibitor', 'Fatty meal → CNS/hydatid', '1st-trimester & liver CI'],
  },
  {
    id: 'mebendazole',
    genericName: 'Mebendazole',
    brandExamples: ['Vermox'],
    class: 'Anthelminthic — Benzimidazole',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Luminal benzimidazole (only ~10% absorbed) blocking helminth β-tubulin for intestinal nematodes (Ascaris, hookworm, pinworm, whipworm); CI in 1st-trimester pregnancy & chronic liver disease.',
    moaPD:
      'Selectively binds helminth β-tubulin, inhibiting microtubule polymerization and impairing parasitic glucose uptake/ATP generation inside the intestinal lumen.',
    pk: {
      absorption: 'Only ~10% absorbed orally (acts primarily as a LUMINAL intestinal agent).',
      distribution: 'Confined largely to the GI lumen; small absorbed fraction >90% protein bound.',
      metabolism: 'Extensive hepatic first-pass inactivation.',
      elimination: 'Excreted >90% unchanged in feces.',
      cypNotes: 'Carbamazepine/Phenytoin lower systemic levels; Cimetidine raises them.',
      halfLife: '2.5–5.5 hours',
    },
    indications: [
      'Broad-spectrum intestinal nematodes: Ascaris lumbricoides, hookworm, Enterobius vermicularis (pinworm — treat whole household!), and Trichuris trichiura (whipworm)',
    ],
    adrs: {
      common: [
        'Mild GI upset (abdominal pain, transient diarrhoea)',
      ],
      redFlag: [
        'Prolonged high doses: hepatotoxicity, bone marrow suppression (neutropenia), and teratogenicity (CI in 1st trimester!)',
        'Rare Stevens-Johnson Syndrome when combined with high-dose Metronidazole',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Metronidazole',
        severity: 'major',
        mechanism: 'Associated with elevated risk of Stevens-Johnson Syndrome (SJS/TEN).',
        management: 'Avoid concurrent Mebendazole + Metronidazole.',
      },
    ],
    contraindications: [
      '1st-trimester pregnancy and chronic liver disease',
    ],
    antidoteOrMonitoring:
      'For Enterobius (pinworm), repeat dose in 2 weeks and treat household contacts simultaneously.',
    examPearl:
      'Mebendazole stays ~90% inside the gut lumen (great for Ascaris, hookworm, Enterobius, Trichuris), while Albendazole enters tissues/CSF for hydatid cysts and neurocysticercosis!',
    highYieldTags: ['Luminal β-tubulin block', 'Intestinal nematodes', '1st-trimester & liver CI'],
  },
  {
    id: 'diethylcarbamazine',
    genericName: 'Diethylcarbamazine (DEC)',
    brandExamples: ['Hetrazan', 'Banocide'],
    class: 'Anthelminthic — GABA Agonist',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Drug of choice for lymphatic filariasis (W. bancrofti, B. malayi/timori, Loa loa); watch MAZZOTTI REACTION from dying microfilariae & neurotoxicity — CI in epilepsy, pregnancy, renal/liver disease!',
    moaPD:
      'Acts as a GABA agonist at helminth neuromuscular junctions (↑ Cl− conductance → hyperpolarization & flaccid paralysis) AND alters microfilarial surface membranes so host macrophages rapidly clear/destroy them.',
    pk: {
      absorption: 'Rapid and complete oral absorption (~90–100%).',
      distribution: 'Distributes evenly across total body water (including CNS).',
      metabolism: 'Partial hepatic metabolism.',
      elimination: 'Predominantly renal excretion (acidic urine accelerates clearance; alkaline urine slows it).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '8–12 hours',
    },
    indications: [
      'Drug of choice for lymphatic filariasis (Wuchereria bancrofti, Brugia malayi, Brugia timori) and loiasis (Loa loa)',
      'Tropical pulmonary eosinophilia',
    ],
    adrs: {
      common: [
        'Headache, malaise, nausea, and arthralgia',
      ],
      redFlag: [
        'MAZZOTTI REACTION (severe inflammatory/allergic reaction to dying microfilariae: high fever, pruritic rash, tender lymphadenitis, hypotension, eosinophilia!)',
        'Neurotoxicity (ataxia, seizures, encephalopathy — especially heavy Loa loa burden!)',
        'Severe ocular damage if given in Onchocerciasis (use Ivermectin instead!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Urinary Alkalinizers (Sodium Bicarbonate)',
        severity: 'moderate',
        mechanism: 'Alkaline urine decreases renal DEC clearance, increasing neurotoxicity risk.',
        management: 'Avoid concurrent urinary alkalinization.',
      },
    ],
    contraindications: [
      'Epilepsy, pregnancy, and renal or liver impairment',
      'Onchocerciasis (river blindness — causes blinding ocular Mazzotti inflammation; use Ivermectin!)',
    ],
    antidoteOrMonitoring:
      'Start with low test doses and pre-treat/manage severe Mazzotti reactions with antihistamines or corticosteroids; screen out Onchocerciasis and heavy Loa loa microfilaraemia first!',
    examPearl:
      'DEC is the classic Malaysian MBBS filariasis drug (Brugia malayi/W. bancrofti) — remember its GABA-agonist flaccid paralysis AND its signature MAZZOTTI REACTION (fever, rash, tender lymph nodes from dying microfilariae)!',
    highYieldTags: ['Filariasis DOC (GABA)', 'Mazzotti reaction', 'Epilepsy & pregnancy CI'],
  },
  {
    id: 'piperazine',
    genericName: 'Piperazine',
    brandExamples: ['Antepar'],
    class: 'Anthelminthic — GABA Agonist',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Worm NMJ GABA agonist causing flaccid paralysis of Ascaris & Enterobius (worms expelled alive by peristalsis); CI in epilepsy, pregnancy, renal/liver impairment & never pair with Pyrantel!',
    moaPD:
      'Selectively agonizes GABA-gated Cl− channels at nematode neuromuscular junctions → hyperpolarization → FLACCID paralysis so live worms lose their grip and are swept out by normal peristalsis (useful in heavy Ascaris load to avoid spastic worm-ball obstruction).',
    pk: {
      absorption: 'Readily absorbed orally.',
      distribution: 'Distributes into total body water and enters CNS.',
      metabolism: 'Partial hepatic metabolism (~25%).',
      elimination: 'Excreted unchanged in urine (~75% — accumulates in renal impairment!).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Variable (cleared within 24 hours)',
    },
    indications: [
      'Ascariasis (Ascaris lumbricoides — alternative especially in partial worm obstruction) and Enterobius vermicularis (pinworm)',
    ],
    adrs: {
      common: [
        'Mild GI upset (nausea, cramps, diarrhoea) and urticaria',
      ],
      redFlag: [
        'Neurotoxicity: ataxia ("worm wobble"), vertigo, nystagmus, visual disturbances, and SEIZURES!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Pyrantel Pamoate',
        severity: 'major',
        mechanism: 'Piperazine causes FLACCID paralysis (GABA) while Pyrantel causes SPASTIC paralysis (nicotinic) → direct physiological ANTAGONISM!',
        management: 'NEVER co-administer Piperazine and Pyrantel Pamoate!',
      },
      {
        interactingDrug: 'Chlorpromazine / Phenothiazines',
        severity: 'major',
        mechanism: 'Synergistically lowers seizure threshold and worsens EPS.',
        management: 'Avoid concurrent phenothiazines.',
      },
    ],
    contraindications: [
      'Epilepsy / seizure disorders, pregnancy, and renal or liver impairment',
    ],
    antidoteOrMonitoring:
      'Monitor for ataxia/neurotoxicity and strictly avoid in seizure patients or CKD.',
    examPearl:
      'Classic worm-paralysis contrast: Piperazine = GABA agonist → FLACCID paralysis; Pyrantel Pamoate = Nicotinic agonist → SPASTIC paralysis. NEVER combine them because they cancel each other out!',
    highYieldTags: ['GABA → flaccid paralysis', 'Ascaris & Enterobius', 'Antagonizes Pyrantel'],
  },
  {
    id: 'pyrantel-pamoate',
    genericName: 'Pyrantel Pamoate',
    brandExamples: ['Combantrin', 'Antiminth'],
    class: 'Anthelminthic — Depolarising NM Blocker',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Poorly absorbed luminal depolarising NM blocker (nicotinic ACh agonist + AChE block → SPASTIC paralysis) for Ascaris, Enterobius & hookworms; mild GI upset only (safe in pregnancy!).',
    moaPD:
      'Acts as a potent nicotinic ACh receptor agonist plus AChE inhibitor at nematode neuromuscular junctions → persistent depolarization → SPASTIC paralysis, causing worms to detach and pass in stool.',
    pk: {
      absorption: 'Poorly absorbed orally (<15% — stays inside the GI lumen!).',
      distribution: 'Confined almost exclusively to intestinal lumen (minimal systemic toxicity!).',
      metabolism: 'Trace absorbed fraction metabolized hepatically.',
      elimination: 'Excreted >50–85% unchanged in feces.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'GI transit time',
    },
    indications: [
      'Ascaris lumbricoides, Enterobius vermicularis (pinworm), and hookworms (Ancylostoma/Necator — NOT Trichuris/whipworm!)',
      'Preferred safe alternative in pregnancy (minimal systemic absorption)',
    ],
    adrs: {
      common: [
        'Mild, transient GI upset (nausea, abdominal cramps, diarrhoea) and mild headache',
      ],
      redFlag: [
        'Rare transient transaminase elevation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Piperazine',
        severity: 'major',
        mechanism: 'Mutually antagonistic mechanisms (spastic depolarising vs flaccid hyperpolarising paralysis)!',
        management: 'NEVER combine Pyrantel Pamoate with Piperazine.',
      },
    ],
    contraindications: [
      'Severe hepatic dysfunction (caution) and concurrent Piperazine',
    ],
    antidoteOrMonitoring:
      'Single oral dose (repeat in 2 weeks for Enterobius); no fasting or purgative required.',
    examPearl:
      'Pyrantel Pamoate = luminal depolarising NM blocker (spastic paralysis) for Ascaris, Enterobius, and hookworm (NOT Trichuris!). Minimal absorption makes it well tolerated and safer in pregnancy — never mix with Piperazine!',
    highYieldTags: ['Nicotinic → spastic paralysis', 'Poorly absorbed (luminal)', 'Never pair with Piperazine'],
  },
  {
    id: 'praziquantel',
    genericName: 'Praziquantel',
    brandExamples: ['Biltricide'],
    class: 'Anthelminthic — Trematode/Cestode Agent',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Drug of choice for ALL trematodes (flukes) & cestodes (tapeworms) — ↑ Ca2+ influx → sustained contraction & tegument damage (crosses BBB); ABSOLUTE CI in OCULAR & SPINAL neurocysticercosis!',
    moaPD:
      'Dramatically increases worm membrane Ca2+ permeability → rapid Ca2+ influx → sustained tetanic spastic contraction AND vacuolization/disruption of the parasite tegument, exposing antigens to host immune attack.',
    pk: {
      absorption: 'Well absorbed orally (~80%; enhanced by food/high-carb meal).',
      distribution: 'Distributes widely and CROSSES BBB into CSF (~15–20% of plasma — kills brain cysticerci!).',
      metabolism: 'Extensive hepatic CYP3A4 first-pass metabolism.',
      elimination: 'Renal (~80% as inactive metabolites).',
      cypNotes: 'CYP3A4 substrate — Rifampicin/Phenytoin/Carbamazepine slash levels; Cimetidine raises levels.',
      halfLife: '1–2.5 hours',
    },
    indications: [
      'Drug of choice for ALL trematodes (flukes): Schistosoma spp., Clonorchis sinensis, Paragonimus westermani (except Fasciola hepatica — use Triclabendazole!)',
      'Drug of choice for cestodes (tapeworms): Taenia saginata, Taenia solium, Diphyllobothrium latum, Hymenolepis nana, and parenchymal neurocysticercosis',
    ],
    adrs: {
      common: [
        'Mild GI discomfort, dizziness, headache, and drowsiness',
      ],
      redFlag: [
        'Severe inflammatory / allergic reactions triggered by antigens released from dying worms (fever, urticaria, seizures/↑ ICP in neurocysticercosis — pre-treat with steroids!)',
        'Irreversible blindness or spinal cord compression if used in ocular or spinal cysticercosis!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inducers (Rifampicin, Carbamazepine, Phenytoin)',
        severity: 'major',
        mechanism: 'Slashes plasma praziquantel levels to undetectable → treatment failure!',
        management: 'CONTRAINDICATED with Rifampicin.',
      },
    ],
    contraindications: [
      'OCULAR cysticercosis (irreversible retinal/eye destruction from inflammatory reaction!)',
      'SPINAL neurocysticercosis (cord oedema/paralysis) and concurrent Rifampicin',
    ],
    antidoteOrMonitoring:
      'Perform fundoscopic eye exam BEFORE treating neurocysticercosis to exclude ocular cysts, and co-administer corticosteroids to suppress CNS inflammation!',
    examPearl:
      'Praziquantel = "Flukes & Tapeworms" (↑ worm Ca2+ → spastic paralysis & tegument damage). #1 exam contraindication: NEVER give in OCULAR or SPINAL neurocysticercosis (dying cyst inflammation causes permanent blindness or cord compression)!',
    highYieldTags: ['Trematodes & Cestodes DOC', '↑ Ca2+ permeability', 'Ocular/spinal cysticercosis CI'],
  },
  {
    id: 'niclosamide',
    genericName: 'Niclosamide',
    brandExamples: ['Yomesan', 'Niclocide'],
    class: 'Anthelminthic — Cestode Agent',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Non-absorbed luminal cestode agent uncoupling mitochondrial oxidative phosphorylation (↓ ATP) for adult intestinal tapeworms ONLY (ineffective for tissue larvae/cysticercosis!).',
    moaPD:
      'Uncouples mitochondrial oxidative phosphorylation and inhibits anaerobic glucose uptake inside adult tapeworm scoleces/segments → rapid ATP depletion → worm death and digestion in gut.',
    pk: {
      absorption: 'NOT absorbed from the GI tract (purely luminal action — chew tablets thoroughly!).',
      distribution: 'Confined strictly to the intestinal lumen (ZERO effect on tissue larvae/cysticerci!).',
      metabolism: 'None.',
      elimination: '100% fecal excretion.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'GI transit time',
    },
    indications: [
      'Adult intestinal tapeworms ONLY: Taenia saginata, Taenia solium, Diphyllobothrium latum, and Hymenolepis nana (2nd-line alternative to Praziquantel)',
    ],
    adrs: {
      common: [
        'Mild GI upset (nausea, abdominal pain, lightheadedness) — minimal systemic ADRs',
      ],
      redFlag: [
        'In Taenia solium, digested proglottids release viable eggs (risk of autoinfection/cysticercosis — give a saline purge 2 hours after Niclosamide!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol',
        severity: 'minor',
        mechanism: 'May slightly increase GI irritation/absorption.',
        management: 'Avoid alcohol on day of treatment.',
      },
    ],
    contraindications: [
      'Tissue larval infections / neurocysticercosis (completely ineffective because NOT absorbed!)',
    ],
    antidoteOrMonitoring:
      'Instruct patient to CHEW tablets thoroughly; give a saline purgative 2 hours later in T. solium to expel intact segments and prevent cysticercosis.',
    examPearl:
      'Niclosamide kills ADULT intestinal tapeworms by blocking mitochondrial ATP synthesis (luminal only — zero absorption!), so it CANNOT treat tissue larvae/neurocysticercosis (use Albendazole/Praziquantel)!',
    highYieldTags: ['Uncouples OxPhos (↓ATP)', 'Adult tapeworms ONLY', 'Not absorbed (luminal)'],
  },
  {
    id: 'ivermectin',
    genericName: 'Ivermectin',
    brandExamples: ['Stromectol', 'Mectizan'],
    class: 'Anthelminthic',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Glutamate-gated Cl− channel agonist causing tonic worm paralysis — drug of choice for Strongyloides, Onchocerciasis (river blindness), and crusted scabies.',
    moaPD:
      'Binds and opens invertebrate glutamate-gated Cl− channels (and potentiates GABA channels) in helminth nerve/muscle cells → Cl− influx → hyperpolarization and paralysis/death (spares mammalian CNS due to BBB P-gp exclusion).',
    pk: {
      absorption: 'Oral bioavailability enhanced by fatty meal.',
      distribution: 'Wide peripheral tissue distribution; excluded from human CNS by BBB P-gp.',
      metabolism: 'Hepatic CYP3A4 metabolism.',
      elimination: 'Excreted almost exclusively in feces (~98%).',
      cypNotes: 'CYP3A4 & P-gp substrate.',
      halfLife: '~18 hours',
    },
    indications: [
      'Drug of choice for Strongyloides stercoralis (strongyloidiasis) and Onchocerca volvulus (onchocerciasis / river blindness)',
      'Cutaneous larva migrans, lymphatic filariasis (mass drug administration), and oral treatment of scabies / lice',
    ],
    adrs: {
      common: [
        'Mild dizziness, pruritus, nausea, and diarrhoea',
      ],
      redFlag: [
        'Mazzotti-type inflammatory reaction in Onchocerciasis (fever, pruritus, lymphadenitis, hypotension — milder than DEC)',
        'Severe fatal encephalopathy if given in heavy Loa loa co-infection!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Strong P-gp Inhibitors',
        severity: 'moderate',
        mechanism: 'Rarely elevates INR; P-gp inhibition may increase CNS entry.',
        management: 'Monitor INR if on Warfarin.',
      },
    ],
    contraindications: [
      'Children < 15 kg, pregnancy, and heavy Loa loa microfilaraemia',
    ],
    antidoteOrMonitoring:
      'Exclude heavy Loa loa infection before mass administration in endemic Central/West Africa.',
    examPearl:
      'Ivermectin opens worm glutamate-gated Cl− channels → #1 drug for Strongyloides, Onchocerciasis (river blindness — safer for eyes than DEC!), and oral scabies!',
    highYieldTags: ['Glutamate-Cl− agonist', 'Strongyloides & Onchocerca', 'Oral scabies DOC'],
  },
];
