import type { DrugEntry } from '../../types';
import { CVS_AUTONOMIC_DRUGS } from './cvsAutonomic';
import { CVS_CARDIO_LIPID_DRUGS } from './cvsCardioLipid';
import { RESPI_CURRICULUM_DRUGS } from './respi';
import { CNS_CURRICULUM_DRUGS } from './cns';
import { GIT_MOTILITY_ACID_DRUGS } from './gitMotilityAcid';
import { GIT_IBD_PARASITIC_DRUGS } from './gitIbdParasitic';
import { URS_CURRICULUM_DRUGS } from './urs';
import { MSK_CURRICULUM_DRUGS } from './msk';
import { HNL_CURRICULUM_DRUGS } from './hnl';

export const CURRICULUM_DRUGS: DrugEntry[] = [
  ...CVS_AUTONOMIC_DRUGS,
  ...CVS_CARDIO_LIPID_DRUGS,
  ...RESPI_CURRICULUM_DRUGS,
  ...CNS_CURRICULUM_DRUGS,
  ...GIT_MOTILITY_ACID_DRUGS,
  ...GIT_IBD_PARASITIC_DRUGS,
  ...URS_CURRICULUM_DRUGS,
  ...MSK_CURRICULUM_DRUGS,
  ...HNL_CURRICULUM_DRUGS,
];
