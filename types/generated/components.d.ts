import type { Schema, Struct } from '@strapi/strapi';

export interface EducationEducation extends Struct.ComponentSchema {
  collectionName: 'components_education_educations';
  info: {
    displayName: 'Education';
    icon: 'book';
  };
  attributes: {
    city: Schema.Attribute.String;
    degree: Schema.Attribute.String;
    institute: Schema.Attribute.String;
    score: Schema.Attribute.String;
    state: Schema.Attribute.String;
    stream: Schema.Attribute.String;
    year: Schema.Attribute.String;
  };
}

export interface ProjectsProjects extends Struct.ComponentSchema {
  collectionName: 'components_projects_projects';
  info: {
    displayName: 'Projects';
    icon: 'layout';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    techStack: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ResumeExperience extends Struct.ComponentSchema {
  collectionName: 'components_resume_experiences';
  info: {
    displayName: 'Experience';
    icon: 'briefcase';
  };
  attributes: {
    city: Schema.Attribute.String;
    companyName: Schema.Attribute.String;
    currentlyWorking: Schema.Attribute.Boolean;
    endDate: Schema.Attribute.String;
    startDate: Schema.Attribute.String;
    state: Schema.Attribute.String;
    title: Schema.Attribute.String;
    workSummary: Schema.Attribute.RichText;
  };
}

export interface SkillsSkills extends Struct.ComponentSchema {
  collectionName: 'components_skills_skills';
  info: {
    displayName: 'Skills';
    icon: 'command';
  };
  attributes: {
    category: Schema.Attribute.String;
    items: Schema.Attribute.JSON;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'education.education': EducationEducation;
      'projects.projects': ProjectsProjects;
      'resume.experience': ResumeExperience;
      'skills.skills': SkillsSkills;
    }
  }
}
