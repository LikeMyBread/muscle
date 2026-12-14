import type { StructureDetails } from '../types/node';
import { resolveAtlasStructureDetails } from './atlasStructureDetails';

/** Verified Wikipedia URLs — checked by scripts/verify-anatomy-links.mjs */
export const STRUCTURE_DETAILS_BY_ID: Record<string, StructureDetails> = {
  bone_skull: {
    definition:
      'The cranial egg sets portrait proportion: face plane tilts forward from the vertical axis.',
    colloquialNames: ['cranium'],
    latinName: 'Cranium',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Human_skull',
  },
  bone_sternum: {
    definition:
      'Chest keystone on the center line; the manubrium projects forward and anchors the clavicles.',
    latinName: 'Sternum',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sternum',
  },
  bone_ribcage: {
    definition: 'Thoracic egg; each rib slopes down from the spine as it wraps forward, so the front is not a flat plane.',
    colloquialNames: ['ribs', 'thoracic cage'],
    latinName: 'Thorax',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Rib_cage',
  },
  bone_spine: {
    definition:
      'Central post from skull base to pelvis; C7 and lumbar curves read in profile and back views.',
    colloquialNames: ['spine', 'backbone', 'vertebral column'],
    latinName: 'Vertebral column',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vertebral_column',
  },
  bone_pelvis: {
    definition:
      'Torso base bucket; ASIS landmarks and pelvic tilt drive contrapposto and leg attachment.',
    colloquialNames: ['hip bone', 'pelvic girdle'],
    latinName: 'Pelvis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Pelvis',
  },
  bone_humerus: {
    definition: 'Upper arm cylinder from shoulder to elbow; deltoid insertion creates outward taper.',
    latinName: 'Humerus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Humerus',
  },
  bone_radius: {
    definition: 'Forearm bone that crosses the ulna in pronation; shapes the front forearm wedge.',
    latinName: 'Radius (bone)',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Radius_(bone)',
  },
  bone_ulna: {
    definition: 'Stable forearm post; the olecranon forms the sharp elbow point on extension.',
    latinName: 'Ulna',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ulna',
  },
  bone_femur: {
    definition: 'Thigh column angled inward toward the knee; sets leg rhythm in standing poses.',
    latinName: 'Femur',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Femur',
  },
  bone_tibia: {
    definition: 'Shin bone carrying weight from knee to ankle; defines the front leg line.',
    colloquialNames: ['shin bone'],
    latinName: 'Tibia',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tibia',
  },
  joint_shoulder: {
    definition: 'Ball-and-socket shoulder joint deep under the deltoid; most mobile joint in the body.',
    colloquialNames: ['glenohumeral joint'],
    latinName: 'Articulatio humeri',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Glenohumeral_joint',
  },
  joint_elbow: {
    definition: 'Hinge joint with a clear bony point; flexion stacks forearm mass on the humerus.',
    latinName: 'Articulatio cubiti',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Elbow',
  },
  joint_hip: {
    definition: 'Ball-and-socket hip joint deep in the pelvis socket, inside the greater trochanter; leg attachment and tilt read start here.',
    latinName: 'Articulatio coxae',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hip_joint',
  },
  joint_knee: {
    definition: 'Hinge splitting the leg into readable masses; patella slides on flexion.',
    latinName: 'Articulatio genus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Knee',
  },
  muscle_rectus_abdominis: {
    definition: 'Front torso segmentation (six-pack rhythm) from pubis to rib cage; shortens and folds when the torso bends forward.',
    colloquialNames: ['abs', 'six-pack'],
    latinName: 'Musculus rectus abdominis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Rectus_abdominis_muscle',
  },
  muscle_external_oblique: {
    definition: 'Diagonal waist wrap; thickens on the compressed side in lateral flexion.',
    colloquialNames: ['obliques'],
    latinName: 'Musculus obliquus externus abdominis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/External_oblique_muscle',
  },
  muscle_serratus_anterior: {
    definition: 'Finger-like slips on the rib cage side; visible on lean torsos when scapula protracts.',
    colloquialNames: ['serratus', 'boxer muscle'],
    latinName: 'Musculus serratus anterior',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Serratus_anterior_muscle',
  },
  muscle_latissimus_dorsi: {
    definition: 'Back wing from spine and pelvis to humerus; shapes armpit shadow in back views.',
    colloquialNames: ['lats'],
    latinName: 'Musculus latissimus dorsi',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Latissimus_dorsi_muscle',
  },
  muscle_erector_spinae: {
    definition: 'Twin columns along the spine in back views; thicken in extension and heavy lifts.',
    colloquialNames: ['spinal erectors'],
    latinName: 'Musculus erector spinae',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Erector_spinae_muscles',
  },
  muscle_pectoralis_major: {
    definition: 'Front chest fan from sternum to humerus; bunches when arms close horizontally.',
    colloquialNames: ['pecs', 'chest muscle'],
    latinName: 'Musculus pectoralis major',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Pectoralis_major',
  },
  bone_clavicle: {
    definition: 'Collar bridge from sternum to shoulder; pitches with arm elevation.',
    colloquialNames: ['collarbone'],
    latinName: 'Clavicula',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Clavicle',
  },
  bone_scapula: {
    definition: 'Shoulder blade sliding on the rib cage; spine and acromion read in back views.',
    colloquialNames: ['shoulder blade'],
    latinName: 'Scapula',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Scapula',
  },
  muscle_deltoid_anterior: {
    definition: 'Front shoulder cap from the clavicle; raises the arm forward.',
    colloquialNames: ['front delt', 'anterior deltoid'],
    latinName: 'Musculus deltoideus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Deltoid_muscle',
  },
  muscle_deltoid_lateral: {
    definition: 'Shoulder cap width in three-quarter views; caps the acromion and reads as the widest point of the shoulder.',
    colloquialNames: ['side delt', 'middle deltoid'],
    latinName: 'Musculus deltoideus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Deltoid_muscle',
  },
  muscle_deltoid_posterior: {
    definition: 'Back shoulder cap from the scapular spine; pulls the raised arm back.',
    colloquialNames: ['rear delt', 'posterior deltoid'],
    latinName: 'Musculus deltoideus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Deltoid_muscle',
  },
  muscle_trapezius_upper: {
    definition: 'Diamond-shaped back sheet from skull and spine to clavicle and scapula; the upper part bunches in a shrug and forms the neck-to-shoulder slope.',
    colloquialNames: ['traps'],
    latinName: 'Musculus trapezius',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Trapezius',
  },
  muscle_sternocleidomastoid: {
    definition: 'Neck V from sternum and clavicle to mastoid; prominent when head rotates away.',
    colloquialNames: ['SCM'],
    latinName: 'Musculus sternocleidomastoideus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sternocleidomastoid_muscle',
  },
  joint_sternoclavicular: {
    definition: 'Sternum–clavicle saddle joint; clavicle rotates like handlebars on arm lift.',
    latinName: 'Articulatio sternoclavicularis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sternoclavicular_joint',
  },
  joint_acromioclavicular: {
    definition: 'Plane joint where clavicle meets the acromion; glides when the shoulder elevates.',
    latinName: 'Articulatio acromioclavicularis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Acromioclavicular_joint',
  },
  joint_proximal_radioulnar: {
    definition: 'Pivot joint at the elbow; radius rotates around the ulna for pronation and supination.',
    latinName: 'Articulatio radioulnaris proximalis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Proximal_radioulnar_joint',
  },
  joint_wrist: {
    definition: 'Ellipsoid radiocarpal joint; flexion, extension, and radial/ulnar deviation at the wrist.',
    latinName: 'Articulatio radiocarpalis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Wrist',
  },
  joint_thumb_cmc: {
    definition: 'Saddle joint at the thumb base; opposition and strong thumb mobility.',
    latinName: 'Articulatio carpometacarpalis pollicis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Carpometacarpal_joint_of_thumb',
  },
  joint_intercarpal: {
    definition: 'Plane joints between carpals; small gliding movements stabilize the wrist block.',
    latinName: 'Articulationes intercarpales',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Intercarpal_joints',
  },
  joint_ankle: {
    definition: 'Hinge talocrural joint; dorsiflexion and plantarflexion at the ankle.',
    latinName: 'Articulatio talocruralis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ankle',
  },
  joint_subtalar: {
    definition: 'Plane subtalar joint below the ankle; inversion and eversion of the foot.',
    latinName: 'Articulatio subtalaris',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Subtalar_joint',
  },
  muscle_biceps_brachii: {
    definition: 'Front arm mass with two heads; bunches on elbow flexion over the brachialis.',
    colloquialNames: ['biceps'],
    latinName: 'Musculus biceps brachii',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Biceps',
  },
  muscle_triceps_long_head: {
    definition: 'Inner head of the back-arm horseshoe, from the scapula below the shoulder joint; the only head that also pulls the arm back.',
    colloquialNames: ['triceps'],
    latinName: 'Caput longum musculi tricipitis brachii',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Triceps',
  },
  muscle_triceps_lateral_head: {
    definition: 'Outer head of the back-arm horseshoe, from the humerus above the radial groove; the bulge seen from the side when the elbow straightens.',
    colloquialNames: ['triceps'],
    latinName: 'Caput laterale musculi tricipitis brachii',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Triceps',
  },
  muscle_triceps_medial_head: {
    definition: 'Deep head under the other two, from the humerus below the radial groove; shows just above the elbow on the inner side.',
    colloquialNames: ['triceps'],
    latinName: 'Caput mediale musculi tricipitis brachii',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Triceps',
  },

  muscle_brachialis: {
    definition: 'Deep front arm bulk under biceps; pushes biceps outward on flexion.',
    latinName: 'Musculus brachialis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Brachialis_muscle',
  },
  muscle_brachioradialis: {
    definition: 'Lateral forearm tie-in ridge near the elbow; most visible in mid-pronation.',
    latinName: 'Musculus brachioradialis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Brachioradialis',
  },
  muscle_extensor_carpi_radialis: {
    definition: 'Dorsal forearm ridge toward the hand; tightens on wrist extension.',
    latinName: 'Musculus extensor carpi radialis longus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Extensor_carpi_radialis_longus',
  },
  muscle_flexor_carpi_radialis: {
    definition: 'Volar forearm ridge toward the palm; bunches on wrist flexion.',
    latinName: 'Musculus flexor carpi radialis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Flexor_carpi_radialis_muscle',
  },
  bone_metacarpals: {
    definition: 'Palm arch bones fanning into fingers; knuckle row curves in a shallow cylinder.',
    latinName: 'Metacarpus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Metacarpal_bones',
  },
  bone_carpals: {
    definition: 'Wrist block of eight bones; the scaphoid and pisiform read on the palm side.',
    colloquialNames: ['wrist bones'],
    latinName: 'Carpus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Carpal_bones',
  },
  bone_phalanges_hand: {
    definition: 'Finger segments in linked cylinders, three per finger and two in the thumb; knuckle spacing drives hand gesture.',
    colloquialNames: ['finger bones'],
    latinName: 'Phalanges of the hand',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Phalanx_bone',
  },
  muscle_thenar_eminence: {
    definition: 'Thumb pad mass on the palm; rolls across the palm in opposition.',
    colloquialNames: ['thenar'],
    latinName: 'Eminentia thenaris',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thenar_eminence',
  },
  muscle_hypothenar_eminence: {
    definition: 'Pinky-side palm mound balancing hand volume.',
    colloquialNames: ['hypothenar'],
    latinName: 'Eminentia hypothenaris',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hypothenar_eminence',
  },
  muscle_flexor_pollicis_brevis: {
    definition: 'Short thumb flexor forming the thenar pad with abductor pollicis brevis and opponens pollicis.',
    latinName: 'Musculus flexor pollicis brevis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Flexor_pollicis_brevis_muscle',
  },
  muscle_lumbricals_hand: {
    definition: 'Four small palm muscles on the deep flexor tendons; bend the knuckles while straightening the fingers.',
    latinName: 'Musculi lumbricales manus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Lumbricals_of_the_hand',
  },
  muscle_dorsal_interossei_hand: {
    definition: 'Dorsal hand muscles spreading fingers apart from the metacarpals.',
    latinName: 'Musculi interossei dorsales manus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dorsal_interossei_of_the_hand',
  },
  muscle_flexor_digitorum_superficialis: {
    definition: 'Front forearm finger flexor from the inner elbow; its tendons run through the palm to the middle finger bones.',
    latinName: 'Musculus flexor digitorum superficialis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Flexor_digitorum_superficialis_muscle',
  },
  muscle_extensor_digitorum: {
    definition: 'Back forearm finger extender from the outer elbow; its tendons rise over the knuckles on finger extension.',
    latinName: 'Musculus extensor digitorum',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Extensor_digitorum_muscle',
  },
  bone_patella: {
    definition: 'Kneecap sliding on flexion; front knee landmark in bent poses.',
    colloquialNames: ['kneecap'],
    latinName: 'Patella',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Patella',
  },
  muscle_quadriceps_rectus_femoris: {
    definition: 'Central quad strap from pelvis to patella; tightens on knee extension.',
    latinName: 'Musculus rectus femoris',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Rectus_femoris_muscle',
  },
  muscle_vastus_lateralis: {
    definition: 'Lateral thigh sweep pushing outward; widens the knee read from front views.',
    colloquialNames: ['outer quad'],
    latinName: 'Musculus vastus lateralis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vastus_lateralis_muscle',
  },
  muscle_vastus_medialis: {
    definition: 'Inner quad teardrop just above the knee; swells on the inner side when the knee locks straight.',
    colloquialNames: ['teardrop muscle', 'inner quad'],
    latinName: 'Musculus vastus medialis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vastus_medialis',
  },
  muscle_vastus_intermedius: {
    definition: 'Deep quad on the front of the femur under the rectus femoris; adds thigh depth without a visible edge.',
    latinName: 'Musculus vastus intermedius',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vastus_intermedius_muscle',
  },
  muscle_semitendinosus: {
    definition: 'Inner hamstring at the surface, from the sit bone to the inner tibia; its long cord-like tendon edges the inner knee pit.',
    colloquialNames: ['medial hamstring'],
    latinName: 'Musculus semitendinosus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Semitendinosus_muscle',
  },
  muscle_semimembranosus: {
    definition: 'Innermost hamstring, deep to the semitendinosus, from the sit bone to the back of the inner tibia; bulges either side of its partner tendon.',
    colloquialNames: ['medial hamstring'],
    latinName: 'Musculus semimembranosus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Semimembranosus_muscle',
  },
  muscle_hamstrings_biceps_femoris: {
    definition: 'Lateral hamstring on back thigh; bunches into the knee pit on flexion.',
    colloquialNames: ['lateral hamstring'],
    latinName: 'Musculus biceps femoris',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Biceps_femoris_muscle',
  },
  muscle_gastrocnemius: {
    definition: 'Twin calf diamond on the back leg; peaks on plantarflexion. Part of triceps surae with soleus.',
    colloquialNames: ['calf', 'calves'],
    latinName: 'Musculus gastrocnemius',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gastrocnemius_muscle',
  },
  muscle_tibialis_anterior: {
    definition: 'Front shin wedge along the tibia; tightens on dorsiflexion.',
    colloquialNames: ['shin muscle'],
    latinName: 'Musculus tibialis anterior',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tibialis_anterior_muscle',
  },
  bone_calcaneus: {
    definition: 'Heel block hitting the ground first; boxy, not pointed.',
    colloquialNames: ['heel bone'],
    latinName: 'Calcaneus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Calcaneus',
  },
  bone_talus: {
    definition: 'Ankle stack bone carrying leg weight onto the foot arch.',
    latinName: 'Talus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Talus_bone',
  },
  bone_metatarsals: {
    definition: 'Forefoot arch bones fanning to toes; weight rolls forward on push-off.',
    latinName: 'Metatarsus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Metatarsal_bones',
  },
  bone_tarsals: {
    definition: 'Midfoot bridge between ankle and metatarsals; navicular and cuboid shape the arch.',
    colloquialNames: ['midfoot bones'],
    latinName: 'Tarsus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tarsus_(skeleton)',
  },
  bone_phalanges_foot: {
    definition: 'Toe segments in shorter cylinders than the hand; big toe has two, others three.',
    colloquialNames: ['toe bones'],
    latinName: 'Phalanges of the foot',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Phalanx_bone',
  },
  muscle_abductor_hallucis: {
    definition: 'Medial arch and big toe mound on the sole.',
    latinName: 'Musculus abductor hallucis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Abductor_hallucis_muscle',
  },
  muscle_flexor_digitorum_brevis: {
    definition: 'Plantar muscle flexing the four small toes; shapes the forefoot pad on the sole.',
    latinName: 'Musculus flexor digitorum brevis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Flexor_digitorum_brevis_muscle',
  },
  muscle_lumbricals_foot: {
    definition: 'Small sole muscles on the long toe-flexor tendons; bend the toe knuckles while straightening the toes.',
    latinName: 'Musculi lumbricales pedis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Lumbricals_of_the_foot',
  },
  muscle_extensor_digitorum_brevis: {
    definition: 'Dorsal foot volume above metatarsals; lifts on toe extension.',
    latinName: 'Musculus extensor digitorum brevis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Extensor_digitorum_brevis_muscle',
  },
  muscle_peroneus_longus: {
    definition: 'Outer lower-leg muscle whose tendon passes behind the outer ankle and under the sole to the big toe side; tight on eversion.',
    colloquialNames: ['fibularis longus'],
    latinName: 'Musculus fibularis longus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Fibularis_longus_muscle',
  },
  // Phase 5 promotions
  muscle_gluteus_maximus: {
    definition: 'Largest buttock mass; drives hip extension and back-leg silhouette.',
    colloquialNames: ['glutes', 'butt muscle'],
    latinName: 'Musculus gluteus maximus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gluteus_maximus',
  },
  muscle_gluteus_medius: {
    definition: 'Upper lateral hip shelf; stabilizes pelvis in single-leg stance.',
    colloquialNames: ['glutes'],
    latinName: 'Musculus gluteus medius',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gluteus_medius',
  },
  muscle_gluteus_minimus: {
    definition: 'Deep lateral hip stabilizer beneath the medius.',
    colloquialNames: ['glutes'],
    latinName: 'Musculus gluteus minimus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gluteus_minimus',
  },
  muscle_tensor_fasciae_latae: {
    definition: 'Small front hip muscle feeding the iliotibial band; shapes outer thigh sweep.',
    colloquialNames: ['TFL'],
    latinName: 'Musculus tensor fasciae latae',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tensor_fasciae_latae_muscle',
  },
  muscle_adductor_longus: {
    definition: 'Inner thigh strap visible on abducted legs; part of the groin mass.',
    colloquialNames: ['adductors'],
    latinName: 'Musculus adductor longus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Adductor_longus_muscle',
  },
  muscle_rhomboid_major: {
    definition: 'Rhomboid sheet between spine and scapula medial border; draws scapula toward spine.',
    colloquialNames: ['rhomboids'],
    latinName: 'Musculus rhomboideus major',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Rhomboid_muscles',
  },
  muscle_infraspinatus: {
    definition: 'Rotator cuff filling the scapula infraspinous fossa; external rotation of the arm.',
    latinName: 'Musculus infraspinatus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Infraspinatus_muscle',
  },
  muscle_teres_major: {
    definition: 'Lower armpit strap from scapula to humerus; adducts and medially rotates the arm.',
    latinName: 'Musculus teres major',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Teres_major_muscle',
  },
  muscle_supraspinatus: {
    definition: 'Rotator cuff above the scapular spine; initiates arm abduction.',
    latinName: 'Musculus supraspinatus',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Supraspinatus_muscle',
  },
  muscle_teres_minor: {
    definition: 'Small rotator cuff strap from the lateral border of the scapula to the greater tubercle, just above teres major; externally rotates the arm.',
    latinName: 'Musculus teres minor',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Teres_minor_muscle',
  },
  muscle_subscapularis: {
    definition: 'Rotator cuff on the front of the scapula, between it and the ribs, to the lesser tubercle; internally rotates the arm. Hidden except deep in the armpit.',
    latinName: 'Musculus subscapularis',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Subscapularis_muscle',
  },
  // Head, face, and deep atlas supplement structures (Wikipedia-sourced)
  bone_mandible: {
    definition: "The mandible (lower jaw or jawbone) is the largest, strongest, and only movable bone of the human skull, forming the lower jaw and holding the lower teeth in place.",
    latinName: "Mandibula",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Mandible",
  },
  bone_maxilla: {
    definition: "The maxilla is the upper fixed bone of the jaw formed from the fusion of two maxillary bones; in humans, it holds the upper teeth and forms the front of the hard palate.",
    latinName: "Maxilla",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Maxilla",
  },
  bone_nasal: {
    definition: "The nasal bones are two small oblong bones, varying in size and form in different individuals; they are placed side by side at the middle and upper part of the face and by their junction, form the bridge of the upper one third of the nose.",
    latinName: "Os nasale",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Nasal_bone",
  },
  bone_zygomatic: {
    definition: "In the human skull, the zygomatic bone, also called cheekbone or malar bone, is a paired irregular bone, situated at the upper and lateral part of the face and forming part of the lateral wall and floor of the orbit, of the temporal fossa and the infratemporal fossa.",
    latinName: "Os zygomaticum",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Zygomatic_bone",
  },
  bone_hyoid: {
    definition: "The hyoid bone, also known as the lingual bone or the tongue-bone, is a horseshoe-shaped bone situated in the anterior midline of the neck between the chin and the thyroid cartilage. At rest, it lies between the base of the mandible and the third cervical vertebra.",
    latinName: "Os hyoideum",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Hyoid_bone",
  },
  muscle_frontalis: {
    definition: "The frontalis muscle is a muscle which covers parts of the forehead of the skull. Some sources consider the frontalis muscle to be a distinct muscle.",
    latinName: "Venter frontalis musculi occipitofrontalis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Frontalis_muscle",
  },
  muscle_masseter: {
    definition: "The masseter is one of the primary muscles of mastication, running from the zygomatic arch to the mandible to elevate the jaw during chewing.",
    latinName: "Musculus masseter",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Masseter_muscle",
  },
  muscle_temporalis: {
    definition: "In anatomy, the temporalis muscle, also known as the temporal muscle, is one of the muscles of mastication (chewing).",
    latinName: "Musculus temporalis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Temporalis_muscle",
  },
  muscle_platysma: {
    definition: "The platysma muscle or platysma is a superficial muscle of the human neck that overlaps the sternocleidomastoid muscle. It covers the anterior surface of the neck superficially.",
    latinName: "Platysma",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Platysma_muscle",
  },
  muscle_zygomaticus_major: {
    definition: "The zygomaticus major muscle is a muscle of the face. It arises from either zygomatic arch (cheekbone); it inserts at the corner of the mouth.",
    latinName: "Musculus zygomaticus major",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Zygomaticus_major_muscle",
  },
  muscle_zygomaticus_minor: {
    definition: "The zygomaticus minor muscle is a muscle of facial expression. It originates from the zygomatic bone, lateral to the rest of the levator labii superioris muscle, and inserts into the outer part of the upper lip.",
    latinName: "Musculus zygomaticus minor",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Zygomaticus_minor_muscle",
  },
  muscle_orbicularis_oris: {
    definition: "In human anatomy, the orbicularis oris muscle is a complex of muscles in the lips that encircles the mouth.",
    latinName: "Musculus orbicularis oris",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Orbicularis_oris_muscle",
  },
  muscle_orbicularis_oculi: {
    definition: "The orbicularis oculi is a sphincter-like muscle in the face that closes the eyelids.",
    latinName: "Musculus orbicularis oculi",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Orbicularis_oculi_muscle",
  },
  muscle_mentalis: {
    definition: "The mentalis muscle is a paired central muscle of the lower lip, situated at the tip of the chin. It originates from the mentum of the mandible, and inserts into the soft tissue of the chin.",
    latinName: "Musculus mentalis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Mentalis",
  },
  muscle_nasalis: {
    definition: "The nasalis muscle is a sphincter-like muscle of the nose. It has a transverse part and an alar part.",
    latinName: "Musculus nasalis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Nasalis_muscle",
  },
  muscle_depressor_anguli_oris: {
    definition: "The depressor anguli oris muscle (triangularis muscle) is a facial muscle. It originates from the mandible and inserts into the angle of the mouth.",
    latinName: "Musculus depressor anguli oris",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Depressor_anguli_oris_muscle",
  },
  muscle_levator_labii_superioris: {
    definition: "The levator labii superioris is a muscle of the human body used in facial expression. It is a broad sheet, the origin of which extends from the side of the nose to the zygomatic bone.",
    latinName: "Musculus levator labii superioris",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Levator_labii_superioris",
  },
  muscle_risorius: {
    definition: "The risorius muscle is a highly variable muscle of facial expression. It has numerous and very variable origins, and inserts into the angle of the mouth.",
    latinName: "Musculus risorius",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Risorius",
  },
  muscle_bucinator: {
    definition: "The buccinator is a thin quadrilateral muscle occupying the space between the maxilla and the mandible at the side of the face, forming the anterior part of the cheek and the lateral wall of the oral cavity.",
    latinName: "Musculus buccinator",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Bucinator_muscle",
  },
  muscle_corrugator_supercilii: {
    definition: "The corrugator supercilii muscle is a small, narrow, pyramidal muscle of the face. It arises from the medial end of the superciliary arch; it inserts into the deep surface of the skin of the eyebrow.",
    latinName: "Musculus corrugator supercilii",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Corrugator_supercilii_muscle",
  },
  muscle_depressor_labii_superioris: {
    definition: "The depressor labii inferioris is a facial muscle of the chin and lower lip that draws the lower lip downward and slightly outward.",
    latinName: "Musculus depressor labii inferioris",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Depressor_labii_inferioris_muscle",
  },
  muscle_depressor_septi_nasi: {
    definition: "The depressor septi nasi muscle is a muscle of the face. It connects the incisive fossa of the maxilla and the orbicularis oris muscle to the nasal septum of the nose.",
    latinName: "Musculus depressor septi nasi",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Depressor_septi_nasi_muscle",
  },
  muscle_levator_anguli_oris: {
    definition: "The levator anguli oris (caninus) is a facial muscle of the mouth arising from the canine fossa, immediately below the infraorbital foramen. It elevates angle of mouth medially.",
    latinName: "Musculus levator anguli oris",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Levator_anguli_oris",
  },
  muscle_levator_nasolabialis: {
    definition: "The levator labii superioris alaeque nasi is a facial muscle running from the frontal process of the maxilla to the nostril and upper lip, flaring the nostril and elevating the upper lip.",
    latinName: "Musculus levator labii superioris alaeque nasi",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Levator_labii_superioris_alaeque_nasi_muscle",
  },
  muscle_procerus: {
    definition: "The procerus muscle is a small pyramidal muscle in the glabella. It is involved in facial expressions such as frowning and those associated with attentional control, and it indirectly helps shield the eyes from bright light.",
    latinName: "Musculus procerus",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Procerus_muscle",
  },
  muscle_piriformis: {
    definition: "The piriformis muscle is a flat, pyramidally-shaped muscle in the gluteal region of the lower limbs. It is one of the six muscles in the lateral rotator group.",
    latinName: "Musculus piriformis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Piriformis_muscle",
  },
  muscle_gemellus_superior: {
    definition: "The gemelli muscles are the inferior gemellus muscle and the superior gemellus muscle, two small accessory fasciculi to the tendon of the internal obturator muscle.",
    latinName: "Musculus gemellus superior",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Gemelli_muscles",
  },
  muscle_gemellus_inferior: {
    definition: "The gemelli muscles are the inferior gemellus muscle and the superior gemellus muscle, two small accessory fasciculi to the tendon of the internal obturator muscle.",
    latinName: "Musculus gemellus inferior",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Gemelli_muscles",
  },
  muscle_quadratus_femoris: {
    definition: "The quadratus femoris is a flat, quadrilateral skeletal muscle. Located on the posterior side of the hip joint, it is a strong external rotator and adductor of the thigh, but also acts to stabilize the femoral head in the acetabulum.",
    latinName: "Musculus quadratus femoris",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Quadratus_femoris_muscle",
  },
  muscle_obturator_internus: {
    definition: "The internal obturator muscle or obturator internus muscle originates on the medial surface of the obturator membrane, the ischium near the membrane, and the rim of the pubis. It exits the pelvic cavity through the lesser sciatic foramen.",
    latinName: "Musculus obturatorius internus",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Internal_obturator_muscle",
  },
  muscle_soleus: {
    definition: "The soleus is a powerful muscle in the back of the lower leg (calf), running from just below the knee to the heel and working with the gastrocnemius in standing and walking.",
    latinName: "Musculus soleus",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Soleus_muscle",
  },
  muscle_gracilis: {
    definition: "The gracilis muscle is the most superficial muscle on the medial side of the thigh. It is thin, flattened and broad above (proximal); narrow and tapered below (distal).",
    latinName: "Musculus gracilis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Gracilis_muscle",
  },
  muscle_sartorius: {
    definition: "The sartorius muscle, historically known as couturier, is the longest muscle in the human body. It is a long, thin, superficial muscle that runs down the length of the thigh in the anterior compartment.",
    latinName: "Musculus sartorius",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Sartorius_muscle",
  },
  muscle_splenius_capitis: {
    definition: "The splenius capitis is a broad, straplike muscle in the back of the neck. It pulls on the base of the skull from the vertebrae in the neck and upper thorax.",
    latinName: "Musculus splenius capitis",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Splenius_capitis_muscle",
  },
  muscle_omohyoid: {
    definition: "The omohyoid muscle is a muscle in the neck. It is one of the infrahyoid muscles.",
    latinName: "Musculus omohyoideus",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Omohyoid_muscle",
  },
};

export function getStructureDetails(nodeId: string, displayName: string): StructureDetails {
  const direct = STRUCTURE_DETAILS_BY_ID[nodeId];
  if (direct) return direct;
  return resolveAtlasStructureDetails(nodeId, displayName, STRUCTURE_DETAILS_BY_ID);
}
