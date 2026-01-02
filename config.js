// Feedback - IBM Team, Stage, and Tag Configuration

const CONFIG = {
  teams: {
    'software-engineering': {
      name: 'Software Engineering',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round']
    },
    'ai-watsonx': {
      name: 'AI & watsonx',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round']
    },
    'cloud': {
      name: 'Cloud',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round']
    },
    'consulting': {
      name: 'Consulting',
      stages: ['Resume Screen', 'Recruiter Screen', 'Case Interview', 'Final Round']
    },
    'data-analytics': {
      name: 'Data & Analytics',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round']
    },
    'design-ux': {
      name: 'Design & UX',
      stages: ['Resume Screen', 'Recruiter Screen', 'Portfolio Review', 'Final Round']
    },
    'enterprise-ops': {
      name: 'Enterprise Operations',
      stages: ['Resume Screen', 'Recruiter Screen', 'Manager Interview', 'Final Round']
    },
    'infrastructure': {
      name: 'Infrastructure & Technology',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round']
    },
    'product-management': {
      name: 'Product Management',
      stages: ['Resume Screen', 'Recruiter Screen', 'Product Interview', 'Final Round']
    },
    'project-management': {
      name: 'Project Management',
      stages: ['Resume Screen', 'Recruiter Screen', 'Manager Interview', 'Final Round']
    },
    'research': {
      name: 'Research',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Research Presentation']
    },
    'sales': {
      name: 'Sales',
      stages: ['Resume Screen', 'Recruiter Screen', 'Sales Pitch', 'Final Round']
    },
    'security': {
      name: 'Security',
      stages: ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round']
    }
  },

  experienceLevels: ['Professional', 'Entry Level', 'Intern'],

  // Tags organized by stage
  tagsByStage: {
    'Resume Screen': {
      'Experience & Qualifications': [
        { id: 'exp_below', label: 'Years of experience below requirement' },
        { id: 'exp_exceeds', label: 'Experience level exceeds role scope' },
        { id: 'degree_missing', label: 'Missing required degree or certification' },
        { id: 'degree_field', label: 'Degree field doesn\'t align with role' }
      ],
      'Skills & Technical': [
        { id: 'skills_missing', label: 'Missing key skills listed in job description' },
        { id: 'tech_stack', label: 'Tech stack or tooling mismatch' },
        { id: 'depth_insufficient', label: 'Insufficient depth in core competency' },
        { id: 'domain_knowledge', label: 'No evidence of required domain knowledge' }
      ],
      'Resume Quality': [
        { id: 'no_impact', label: 'Resume lacks quantified achievements' },
        { id: 'gaps_unexplained', label: 'Unclear job history or unexplained gaps' },
        { id: 'responsibilities_unclear', label: 'Role responsibilities unclear' },
        { id: 'formatting', label: 'Resume organization or formatting issues' }
      ],
      'Role Fit': [
        { id: 'location', label: 'Location or relocation mismatch' },
        { id: 'salary', label: 'Salary expectations misaligned' },
        { id: 'role_type', label: 'Looking for different role type (IC vs management)' }
      ],
      'Process': [
        { id: 'filled', label: 'Position filled before review' },
        { id: 'closed', label: 'Requisition closed or on hold' },
        { id: 'stronger', label: 'Moving forward with other candidates' }
      ]
    },

    'Recruiter Screen': {
      'Communication': [
        { id: 'articulation', label: 'Difficulty articulating experience clearly' },
        { id: 'specificity', label: 'Responses lacked specificity or depth' },
        { id: 'transitions', label: 'Unable to explain career transitions' },
        { id: 'company_knowledge', label: 'Limited knowledge of IBM or role' }
      ],
      'Logistics & Expectations': [
        { id: 'timeline', label: 'Timeline doesn\'t align (start date, availability)' },
        { id: 'comp_mismatch', label: 'Compensation expectations misaligned' },
        { id: 'remote', label: 'Location or remote preferences incompatible' },
        { id: 'visa', label: 'Visa or work authorization issues' }
      ],
      'Experience Verification': [
        { id: 'exp_different', label: 'Experience level different than resume indicated' },
        { id: 'skills_less', label: 'Skills depth less than indicated' },
        { id: 'history_inconsistent', label: 'Job history inconsistencies' }
      ],
      'Interest & Engagement': [
        { id: 'enthusiasm', label: 'Limited enthusiasm for role or IBM' },
        { id: 'why_unclear', label: 'Unclear on why they want this specific role' },
        { id: 'no_questions', label: 'No questions about the opportunity' }
      ],
      'Process': [
        { id: 'advanced_others', label: 'Advanced other candidates' },
        { id: 'req_changed', label: 'Role requirements changed' },
        { id: 'on_hold', label: 'Position filled or on hold' }
      ]
    },

    'Technical Screen': {
      'Technical Depth': [
        { id: 'algo_gaps', label: 'Algorithm or data structure knowledge gaps' },
        { id: 'system_design', label: 'System design reasoning needs development' },
        { id: 'coding_fluency', label: 'Coding fluency below expectations' },
        { id: 'debugging', label: 'Debugging or problem-solving approach unclear' },
        { id: 'optimization', label: 'Unable to optimize initial solution' }
      ],
      'Domain Knowledge': [
        { id: 'domain_depth', label: 'Insufficient depth in required domain' },
        { id: 'tools_unfamiliar', label: 'Unfamiliar with industry-standard tools' },
        { id: 'tech_gaps', label: 'Knowledge gaps in core technologies' }
      ],
      'Problem-Solving': [
        { id: 'breakdown', label: 'Difficulty breaking down complex problems' },
        { id: 'clarify', label: 'Did not clarify requirements before starting' },
        { id: 'hints', label: 'Struggled to adapt when given hints' },
        { id: 'testing', label: 'Did not test or verify solution' }
      ],
      'Communication': [
        { id: 'explain_decisions', label: 'Difficulty explaining technical decisions' },
        { id: 'think_aloud', label: 'Did not think aloud or share reasoning' },
        { id: 'feedback', label: 'Struggled to incorporate feedback' }
      ],
      'Assessment': [
        { id: 'incomplete', label: 'Take-home project incomplete' },
        { id: 'code_quality', label: 'Code quality or organization concerns' },
        { id: 'instructions', label: 'Did not follow instructions or requirements' }
      ]
    },

    'Onsite / Final Round': {
      'Technical Performance': [
        { id: 'inconsistent', label: 'Inconsistent performance across interviews' },
        { id: 'depth_level', label: 'Depth not sufficient for level' },
        { id: 'scenarios', label: 'Struggled with role-specific scenarios' }
      ],
      'Behavioral & Soft Skills': [
        { id: 'star', label: 'Examples lacked specificity (STAR method)' },
        { id: 'impact', label: 'Difficulty articulating past impact' },
        { id: 'leadership', label: 'Leadership or collaboration examples unclear' },
        { id: 'conflict', label: 'Conflict resolution approach concerns' }
      ],
      'Role & Level Fit': [
        { id: 'level_mismatch', label: 'Better suited for different level' },
        { id: 'role_mismatch', label: 'Better suited for different role type' },
        { id: 'scope', label: 'Scope of past work doesn\'t match role needs' }
      ],
      'Team Dynamics': [
        { id: 'working_style', label: 'Working style may not align with team' },
        { id: 'collab_style', label: 'Collaboration approach differs from team norms' },
        { id: 'comm_style', label: 'Communication style mismatch' }
      ],
      'Judgment': [
        { id: 'prioritization', label: 'Prioritization approach unclear' },
        { id: 'risk', label: 'Risk assessment reasoning concerns' },
        { id: 'ambiguity', label: 'Struggled with ambiguous scenarios' }
      ],
      'Process': [
        { id: 'offer_other', label: 'Extended offer to another candidate' },
        { id: 'internal', label: 'Internal candidate selected' },
        { id: 'headcount', label: 'Headcount or budget changes' }
      ]
    },

    // Stage aliases
    'Case Interview': 'Technical Screen',
    'Portfolio Review': 'Technical Screen',
    'Manager Interview': 'Technical Screen',
    'Product Interview': 'Technical Screen',
    'Research Presentation': 'Onsite / Final Round',
    'Sales Pitch': 'Technical Screen',
    'Final Round': 'Onsite / Final Round'
  },

  // Team-specific additional tags
  teamTags: {
    'consulting': {
      'Case Performance': [
        { id: 'case_structure', label: 'Case structuring needs development' },
        { id: 'quant_skills', label: 'Quantitative or math skills gap' },
        { id: 'framework', label: 'Framework application too rigid' },
        { id: 'business_judgment', label: 'Business judgment or insights lacking' },
        { id: 'recommendation', label: 'Did not drive to recommendation' }
      ]
    },
    'design-ux': {
      'Design Skills': [
        { id: 'portfolio_weak', label: 'Portfolio lacks depth or variety' },
        { id: 'process_unclear', label: 'Design process not clearly articulated' },
        { id: 'user_research', label: 'User research approach needs development' },
        { id: 'visual_design', label: 'Visual design skills gap' },
        { id: 'critique', label: 'Difficulty receiving or giving design critique' }
      ]
    },
    'product-management': {
      'Product Skills': [
        { id: 'prioritization_pm', label: 'Prioritization framework unclear' },
        { id: 'metrics', label: 'Metrics-driven thinking needs development' },
        { id: 'stakeholder', label: 'Stakeholder management experience gap' },
        { id: 'technical_depth_pm', label: 'Technical depth insufficient for role' },
        { id: 'customer_focus', label: 'Customer focus not demonstrated' }
      ]
    },
    'research': {
      'Research Skills': [
        { id: 'publication', label: 'Publication record below expectations' },
        { id: 'research_vision', label: 'Research vision unclear' },
        { id: 'methodology', label: 'Research methodology concerns' },
        { id: 'presentation', label: 'Research presentation needs improvement' },
        { id: 'collaboration_research', label: 'Research collaboration experience gap' }
      ]
    },
    'sales': {
      'Sales Skills': [
        { id: 'quota', label: 'Quota attainment history concerns' },
        { id: 'pipeline', label: 'Pipeline management approach unclear' },
        { id: 'discovery', label: 'Discovery and qualification skills gap' },
        { id: 'closing', label: 'Closing skills need development' },
        { id: 'industry_knowledge', label: 'Industry or vertical knowledge gap' }
      ]
    }
  }
};

// Helper function to get tags for a given team and stage
function getTagsForStage(team, stage) {
  // Get the canonical stage name (handle aliases)
  let canonicalStage = CONFIG.tagsByStage[stage];
  if (typeof canonicalStage === 'string') {
    canonicalStage = CONFIG.tagsByStage[canonicalStage];
  } else {
    canonicalStage = CONFIG.tagsByStage[stage];
  }

  if (!canonicalStage || typeof canonicalStage === 'string') {
    // Fallback to base stages
    const baseStages = ['Resume Screen', 'Recruiter Screen', 'Technical Screen', 'Onsite / Final Round'];
    for (const base of baseStages) {
      if (stage.toLowerCase().includes(base.toLowerCase().split(' ')[0])) {
        canonicalStage = CONFIG.tagsByStage[base];
        break;
      }
    }
  }

  // Clone the tags to avoid mutation
  const tags = JSON.parse(JSON.stringify(canonicalStage || CONFIG.tagsByStage['Resume Screen']));

  // Add team-specific tags if available
  if (CONFIG.teamTags[team]) {
    Object.assign(tags, CONFIG.teamTags[team]);
  }

  return tags;
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CONFIG, getTagsForStage };
}
