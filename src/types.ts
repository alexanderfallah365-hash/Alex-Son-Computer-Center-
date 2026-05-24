import { ElementType } from 'react';

export interface Objective {
  id: number;
  text: string;
}

export interface Role {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TechStackCategory {
  category: string;
  technologies: string[];
}

export interface InteractionGuideline {
  type: string;
  description: string;
}

export interface Principle {
  title: string;
  description: string;
}

export interface DocumentData {
  version: string;
  companyName: string;
  title: string;
  companyProfile: string;
  roles: Role[];
  objectives: Objective[];
  techStack: TechStackCategory[];
  emailStandards: {
    tone: string;
    structure: string[];
    slas: string;
  };
  longTermVision: string;
  operationalPrinciples: Principle[];
  interactionGuidelines: InteractionGuideline[];
  professionalCommitment: string;
}
