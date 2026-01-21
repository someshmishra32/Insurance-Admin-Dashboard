import type { Attribute, Schema } from '@strapi/strapi';

export interface CommonChecklistItem extends Schema.Component {
  collectionName: 'components_common_checklist_items';
  attributes: {
    isMandatory: Attribute.Boolean & Attribute.DefaultTo<true>;
    text: Attribute.String & Attribute.Required;
  };
}

export interface CommonExample extends Schema.Component {
  collectionName: 'components_common_examples';
  attributes: {
    description: Attribute.String;
    text: Attribute.Text & Attribute.Required;
  };
}

export interface CommonExclusionItem extends Schema.Component {
  collectionName: 'components_common_exclusion_items';
  attributes: {
    reason: Attribute.Text;
    text: Attribute.Text & Attribute.Required;
  };
}

export interface CommonFeature extends Schema.Component {
  collectionName: 'components_common_features';
  attributes: {
    description: Attribute.Text &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    isHighlight: Attribute.Boolean & Attribute.DefaultTo<false>;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
  };
}

export interface CommonInclusionItem extends Schema.Component {
  collectionName: 'components_common_inclusion_items';
  attributes: {
    description: Attribute.Text;
    text: Attribute.Text & Attribute.Required;
  };
}

export interface CommonInclusionsExclusions extends Schema.Component {
  collectionName: 'components_common_inclusions_exclusions';
  attributes: {
    exclusions: Attribute.Component<'common.exclusion-item', true>;
    inclusions: Attribute.Component<'common.inclusion-item', true>;
  };
}

export interface CommonKeyPoint extends Schema.Component {
  collectionName: 'components_common_key_points';
  attributes: {
    point: Attribute.Text & Attribute.Required;
    reference: Attribute.String;
  };
}

export interface CommonMessage extends Schema.Component {
  collectionName: 'components_common_messages';
  attributes: {
    author: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    message: Attribute.Text & Attribute.Required;
    sentAt: Attribute.DateTime & Attribute.Required;
    type: Attribute.Enumeration<
      ['Email', 'Phone', 'WhatsApp', 'SMS', 'In-App']
    >;
  };
}

export interface CommonMetric extends Schema.Component {
  collectionName: 'components_common_metrics';
  attributes: {
    description: Attribute.Text &
      Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    label: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    value: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
  };
}

export interface CommonPremiumRange extends Schema.Component {
  collectionName: 'components_common_premium_ranges';
  attributes: {
    currency: Attribute.Enumeration<['INR', 'USD']> &
      Attribute.DefaultTo<'INR'>;
    frequency: Attribute.Enumeration<
      ['Monthly', 'Quarterly', 'Half-yearly', 'Annual']
    > &
      Attribute.DefaultTo<'Annual'>;
    maxPremium: Attribute.Decimal &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    minPremium: Attribute.Decimal &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
  };
}

export interface CommonRider extends Schema.Component {
  collectionName: 'components_common_riders';
  attributes: {
    additionalCost: Attribute.Decimal &
      Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    coverage: Attribute.Decimal;
    description: Attribute.Text & Attribute.Required;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 150;
      }>;
  };
}

export interface CommonTag extends Schema.Component {
  collectionName: 'components_common_tags';
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    slug: Attribute.String & Attribute.Required;
  };
}

export interface ComplianceBlogCompliance extends Schema.Component {
  collectionName: 'components_compliance_blog_compliance';
  attributes: {
    complianceNotes: Attribute.Text;
    disclaimer: Attribute.RichText & Attribute.Required;
    dpdpConsent: Attribute.Boolean & Attribute.DefaultTo<false>;
    irdaiApproved: Attribute.Boolean & Attribute.DefaultTo<false>;
    reviewedAt: Attribute.DateTime;
    reviewedBy: Attribute.Relation<
      'compliance.blog-compliance',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
  };
}

export interface ComplianceDisclaimer extends Schema.Component {
  collectionName: 'components_compliance_disclaimers';
  attributes: {
    placement: Attribute.Enumeration<['Top', 'Bottom', 'Inline', 'Popup']> &
      Attribute.DefaultTo<'Bottom'>;
    priority: Attribute.Integer &
      Attribute.SetMinMax<
        {
          max: 10;
          min: 1;
        },
        number
      > &
      Attribute.DefaultTo<5>;
    text: Attribute.RichText & Attribute.Required;
    type: Attribute.Enumeration<
      [
        'General Disclaimer',
        'IRDAI Notice',
        'Tax Benefits',
        'Claims Process',
        'Data Privacy',
        'Custom'
      ]
    > &
      Attribute.Required;
  };
}

export interface ComplianceForbiddenWordMatch extends Schema.Component {
  collectionName: 'components_compliance_forbidden_word_matches';
  attributes: {
    category: Attribute.Enumeration<
      [
        'Misleading Claim',
        'Guaranteed Promise',
        'Prohibited Term',
        'Data Privacy Violation',
        'Regulatory Violation'
      ]
    > &
      Attribute.Required;
    context: Attribute.Text;
    replacement: Attribute.String;
    word: Attribute.String & Attribute.Required;
  };
}

export interface ComplianceIssue extends Schema.Component {
  collectionName: 'components_compliance_issues';
  attributes: {
    description: Attribute.Text & Attribute.Required;
    resolved: Attribute.Boolean & Attribute.DefaultTo<false>;
    severity: Attribute.Enumeration<['Critical', 'High', 'Medium', 'Low']> &
      Attribute.Required;
    suggestion: Attribute.Text;
    type: Attribute.Enumeration<
      [
        'Forbidden Word',
        'Missing Disclaimer',
        'Misleading Claim',
        'Data Privacy',
        'IRDAI Violation',
        'Other'
      ]
    > &
      Attribute.Required;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'common.checklist-item': CommonChecklistItem;
      'common.example': CommonExample;
      'common.exclusion-item': CommonExclusionItem;
      'common.feature': CommonFeature;
      'common.inclusion-item': CommonInclusionItem;
      'common.inclusions-exclusions': CommonInclusionsExclusions;
      'common.key-point': CommonKeyPoint;
      'common.message': CommonMessage;
      'common.metric': CommonMetric;
      'common.premium-range': CommonPremiumRange;
      'common.rider': CommonRider;
      'common.tag': CommonTag;
      'compliance.blog-compliance': ComplianceBlogCompliance;
      'compliance.disclaimer': ComplianceDisclaimer;
      'compliance.forbidden-word-match': ComplianceForbiddenWordMatch;
      'compliance.issue': ComplianceIssue;
    }
  }
}
