import type { Attribute, Schema } from '@strapi/strapi';

export interface AdminApiToken extends Schema.CollectionType {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::api-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<''>;
    expiresAt: Attribute.DateTime;
    lastUsedAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Attribute.Relation<
      'admin::api-token',
      'oneToMany',
      'admin::api-token-permission'
    >;
    type: Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Attribute.Required &
      Attribute.DefaultTo<'read-only'>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::api-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Schema.CollectionType {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::api-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    token: Attribute.Relation<
      'admin::api-token-permission',
      'manyToOne',
      'admin::api-token'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::api-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminPermission extends Schema.CollectionType {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Attribute.JSON & Attribute.DefaultTo<{}>;
    conditions: Attribute.JSON & Attribute.DefaultTo<[]>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    properties: Attribute.JSON & Attribute.DefaultTo<{}>;
    role: Attribute.Relation<'admin::permission', 'manyToOne', 'admin::role'>;
    subject: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminRole extends Schema.CollectionType {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'admin::role', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    description: Attribute.String;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Attribute.Relation<
      'admin::role',
      'oneToMany',
      'admin::permission'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<'admin::role', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    users: Attribute.Relation<'admin::role', 'manyToMany', 'admin::user'>;
  };
}

export interface AdminTransferToken extends Schema.CollectionType {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::transfer-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<''>;
    expiresAt: Attribute.DateTime;
    lastUsedAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Attribute.Relation<
      'admin::transfer-token',
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::transfer-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminTransferTokenPermission extends Schema.CollectionType {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::transfer-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    token: Attribute.Relation<
      'admin::transfer-token-permission',
      'manyToOne',
      'admin::transfer-token'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'admin::transfer-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminUser extends Schema.CollectionType {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    blocked: Attribute.Boolean & Attribute.Private & Attribute.DefaultTo<false>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'admin::user', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.Private &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Attribute.Boolean &
      Attribute.Private &
      Attribute.DefaultTo<false>;
    lastname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Attribute.String;
    registrationToken: Attribute.String & Attribute.Private;
    resetPasswordToken: Attribute.String & Attribute.Private;
    roles: Attribute.Relation<'admin::user', 'manyToMany', 'admin::role'> &
      Attribute.Private;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<'admin::user', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    username: Attribute.String;
  };
}

export interface ApiBlogPostBlogPost extends Schema.CollectionType {
  collectionName: 'blog_posts';
  info: {
    description: 'Blog articles and educational content';
    displayName: 'Blog Post';
    pluralName: 'blog-posts';
    singularName: 'blog-post';
  };
  options: {
    draftAndPublish: true;
    increments: true;
    timestamps: true;
  };
  pluginOptions: {
    i18n: {
      localized: false;
    };
  };
  attributes: {
    author: Attribute.Relation<
      'api::blog-post.blog-post',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    category: Attribute.Relation<
      'api::blog-post.blog-post',
      'manyToOne',
      'api::category.category'
    > &
      Attribute.Required;
    compliance: Attribute.Component<'compliance.blog-compliance'> &
      Attribute.Required;
    content: Attribute.RichText & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::blog-post.blog-post',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    disclaimerTemplates: Attribute.Relation<
      'api::blog-post.blog-post',
      'manyToMany',
      'api::disclaimer-template.disclaimer-template'
    >;
    excerpt: Attribute.Text &
      Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    featuredImage: Attribute.Media<'images'>;
    publishedAt: Attribute.DateTime;
    readingTime: Attribute.Integer &
      Attribute.SetMinMax<
        {
          max: 120;
          min: 1;
        },
        number
      > &
      Attribute.DefaultTo<5>;
    seoDescription: Attribute.Text &
      Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    seoTitle: Attribute.String &
      Attribute.SetMinMaxLength<{
        maxLength: 60;
        minLength: 30;
      }>;
    slug: Attribute.UID<'api::blog-post.blog-post', 'title'> &
      Attribute.Required &
      Attribute.Unique;
    status: Attribute.Enumeration<
      ['Draft', 'Review', 'Approved', 'Published', 'Archived']
    > &
      Attribute.Required &
      Attribute.DefaultTo<'Draft'>;
    tags: Attribute.Component<'common.tag', true>;
    title: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 200;
        minLength: 5;
      }>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::blog-post.blog-post',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    viewCount: Attribute.Integer & Attribute.DefaultTo<0>;
  };
}

export interface ApiCategoryCategory extends Schema.CollectionType {
  collectionName: 'categories';
  info: {
    description: 'Content categorization for blog posts';
    displayName: 'Category';
    pluralName: 'categories';
    singularName: 'category';
  };
  options: {
    draftAndPublish: true;
    increments: true;
    timestamps: true;
  };
  pluginOptions: {
    i18n: {
      localized: false;
    };
  };
  attributes: {
    blogPosts: Attribute.Relation<
      'api::category.category',
      'oneToMany',
      'api::blog-post.blog-post'
    >;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::category.category',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.Text &
      Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    publishedAt: Attribute.DateTime;
    slug: Attribute.UID<'api::category.category', 'name'> &
      Attribute.Required &
      Attribute.Unique;
    sortOrder: Attribute.Integer & Attribute.DefaultTo<0>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::category.category',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiComplianceLogComplianceLog extends Schema.CollectionType {
  collectionName: 'compliance_logs';
  info: {
    description: 'Track all compliance checks and approvals';
    displayName: 'Compliance Log';
    pluralName: 'compliance-logs';
    singularName: 'compliance-log';
  };
  options: {
    increments: true;
    timestamps: true;
  };
  pluginOptions: {
    i18n: {
      localized: false;
    };
  };
  attributes: {
    approvedAt: Attribute.DateTime;
    checkedBy: Attribute.Relation<
      'api::compliance-log.compliance-log',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    content: Attribute.Text & Attribute.Required;
    contentId: Attribute.String & Attribute.Required;
    contentType: Attribute.Enumeration<
      [
        'Blog Post',
        'Product Description',
        'Company Details',
        'Email',
        'Advertisement'
      ]
    > &
      Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::compliance-log.compliance-log',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    disclaimersAdded: Attribute.Component<'compliance.disclaimer', true>;
    dpdpCompliant: Attribute.Boolean & Attribute.DefaultTo<false>;
    forbiddenWordsFound: Attribute.Component<
      'compliance.forbidden-word-match',
      true
    >;
    irdaiReference: Attribute.String;
    issues: Attribute.Component<'compliance.issue', true>;
    rejectionReason: Attribute.Text;
    reviewNotes: Attribute.RichText;
    status: Attribute.Enumeration<
      ['Approved', 'Flagged', 'Rejected', 'Pending Review']
    > &
      Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::compliance-log.compliance-log',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiComplianceRuleComplianceRule extends Schema.CollectionType {
  collectionName: 'compliance_rules';
  info: {
    description: 'Configurable rules for content compliance checking';
    displayName: 'Compliance Rule';
    pluralName: 'compliance-rules';
    singularName: 'compliance-rule';
  };
  options: {
    draftAndPublish: false;
    increments: true;
    timestamps: true;
  };
  attributes: {
    applicableToContentTypes: Attribute.Enumeration<
      [
        'Blog Post',
        'Product Description',
        'Company Description',
        'Email',
        'Advertisement',
        'Social Media',
        'All'
      ]
    > &
      Attribute.DefaultTo<'All'>;
    autoFix: Attribute.Boolean & Attribute.DefaultTo<false>;
    autoFixReplacement: Attribute.Text;
    category: Attribute.Enumeration<
      [
        'Misleading Claims',
        'Forbidden Terms',
        'Data Privacy',
        'Tax Benefits',
        'Medical Claims',
        'Regulatory Violation',
        'General IRDAI',
        'DPDP Act',
        'Custom'
      ]
    > &
      Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::compliance-rule.compliance-rule',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.Text & Attribute.Required;
    irdaiReference: Attribute.String;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    lastModifiedBy: Attribute.Relation<
      'api::compliance-rule.compliance-rule',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    pattern: Attribute.Text & Attribute.Required;
    severity: Attribute.Enumeration<
      ['Critical', 'High', 'Medium', 'Low', 'Warning']
    > &
      Attribute.Required &
      Attribute.DefaultTo<'Medium'>;
    suggestion: Attribute.RichText;
    testContent: Attribute.Text;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::compliance-rule.compliance-rule',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiDisclaimerTemplateDisclaimerTemplate
  extends Schema.CollectionType {
  collectionName: 'disclaimer_templates';
  info: {
    description: 'Pre-approved disclaimer templates for different contexts';
    displayName: 'Disclaimer Template';
    pluralName: 'disclaimer-templates';
    singularName: 'disclaimer-template';
  };
  options: {
    draftAndPublish: false;
    increments: true;
    timestamps: true;
  };
  attributes: {
    applicableToContentTypes: Attribute.Enumeration<
      [
        'Blog Post',
        'Product Description',
        'Comparison',
        'Calculator',
        'Email',
        'Advertisement',
        'All'
      ]
    >;
    approvedAt: Attribute.DateTime;
    approvedBy: Attribute.Relation<
      'api::disclaimer-template.disclaimer-template',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    category: Attribute.Enumeration<
      [
        'General Insurance',
        'Tax Benefits',
        'Medical Claims',
        'Claims Process',
        'Underwriting',
        'Data Privacy',
        'IRDAI Notice',
        'Investment Risk',
        'Comparison',
        'Custom'
      ]
    > &
      Attribute.Required;
    content: Attribute.RichText & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::disclaimer-template.disclaimer-template',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    effectiveDate: Attribute.DateTime;
    expiryDate: Attribute.DateTime;
    irdaiCode: Attribute.String;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    language: Attribute.Enumeration<
      ['English', 'Hindi', 'Gujarati', 'Marathi']
    > &
      Attribute.Required &
      Attribute.DefaultTo<'English'>;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    placement: Attribute.Enumeration<
      ['Top', 'Bottom', 'Inline', 'Popup', 'Modal', 'Footer']
    > &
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
    shortVersion: Attribute.Text;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::disclaimer-template.disclaimer-template',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiForbiddenWordForbiddenWord extends Schema.CollectionType {
  collectionName: 'forbidden_words';
  info: {
    description: 'Database of prohibited terms in insurance content';
    displayName: 'Forbidden Word';
    pluralName: 'forbidden-words';
    singularName: 'forbidden-word';
  };
  options: {
    draftAndPublish: false;
    increments: true;
    timestamps: true;
  };
  attributes: {
    applicableToContentTypes: Attribute.Enumeration<
      [
        'Blog Post',
        'Product Description',
        'Company Description',
        'Email',
        'Advertisement',
        'All'
      ]
    > &
      Attribute.DefaultTo<'All'>;
    applicableToLanguages: Attribute.Enumeration<['English', 'Hindi', 'All']> &
      Attribute.DefaultTo<'All'>;
    caseSensitive: Attribute.Boolean & Attribute.DefaultTo<false>;
    category: Attribute.Enumeration<
      [
        'Guaranteed Promise',
        'Misleading Claim',
        'Prohibited Term',
        'Medical Claim',
        'Tax Claim',
        'Data Privacy Violation',
        'Regulatory Violation',
        'Marketing Violation'
      ]
    > &
      Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::forbidden-word.forbidden-word',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    examples: Attribute.Component<'common.example', true>;
    irdaiReference: Attribute.String;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    reason: Attribute.Text & Attribute.Required;
    severity: Attribute.Enumeration<['Critical', 'High', 'Medium', 'Low']> &
      Attribute.Required &
      Attribute.DefaultTo<'High'>;
    suggestedReplacement: Attribute.Text;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::forbidden-word.forbidden-word',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    wholeWordOnly: Attribute.Boolean & Attribute.DefaultTo<true>;
    word: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
  };
}

export interface ApiInsuranceCompanyInsuranceCompany
  extends Schema.CollectionType {
  collectionName: 'insurance_companies';
  info: {
    description: 'Insurance providers and their details';
    displayName: 'Insurance Company';
    pluralName: 'insurance-companies';
    singularName: 'insurance-company';
  };
  options: {
    draftAndPublish: true;
    increments: true;
    timestamps: true;
  };
  pluginOptions: {
    i18n: {
      localized: false;
    };
  };
  attributes: {
    avgApprovalTime: Attribute.String;
    claimSettlementRatio: Attribute.Decimal &
      Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      >;
    contactEmail: Attribute.Email;
    contactPhone: Attribute.String;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::insurance-company.insurance-company',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.RichText & Attribute.Required;
    disclaimerTemplates: Attribute.Relation<
      'api::insurance-company.insurance-company',
      'manyToMany',
      'api::disclaimer-template.disclaimer-template'
    >;
    establishedYear: Attribute.Integer &
      Attribute.SetMinMax<
        {
          max: 2100;
          min: 1800;
        },
        number
      >;
    headquarter: Attribute.String;
    hospitalNetwork: Attribute.Integer &
      Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    isinCode: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 12;
        minLength: 12;
      }>;
    isVerified: Attribute.Boolean & Attribute.DefaultTo<false>;
    keyMetrics: Attribute.Component<'common.metric', true>;
    logo: Attribute.Media<'images'>;
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 150;
      }>;
    products: Attribute.Relation<
      'api::insurance-company.insurance-company',
      'oneToMany',
      'api::insurance-product.insurance-product'
    >;
    publishedAt: Attribute.DateTime;
    rating: Attribute.Decimal &
      Attribute.Private &
      Attribute.SetMinMax<
        {
          max: 5;
          min: 0;
        },
        number
      >;
    regulatoryNotes: Attribute.Text;
    slug: Attribute.UID<'api::insurance-company.insurance-company', 'name'> &
      Attribute.Required &
      Attribute.Unique;
    status: Attribute.Enumeration<['Active', 'Inactive', 'Suspended']> &
      Attribute.Required &
      Attribute.DefaultTo<'Active'>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::insurance-company.insurance-company',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    website: Attribute.String & Attribute.Required;
  };
}

export interface ApiInsuranceProductInsuranceProduct
  extends Schema.CollectionType {
  collectionName: 'insurance_products';
  info: {
    description: 'Insurance plans and products offered by companies';
    displayName: 'Insurance Product';
    pluralName: 'insurance-products';
    singularName: 'insurance-product';
  };
  options: {
    draftAndPublish: true;
    increments: true;
    timestamps: true;
  };
  pluginOptions: {
    i18n: {
      localized: false;
    };
  };
  attributes: {
    approvalDate: Attribute.DateTime;
    approvalStatus: Attribute.Enumeration<
      ['Pending', 'Approved', 'Rejected', 'Discontinued']
    > &
      Attribute.Required &
      Attribute.DefaultTo<'Pending'>;
    brochureFile: Attribute.Media<'files'>;
    brochureUrl: Attribute.String;
    company: Attribute.Relation<
      'api::insurance-product.insurance-product',
      'manyToOne',
      'api::insurance-company.insurance-company'
    > &
      Attribute.Required;
    comparableProducts: Attribute.Relation<
      'api::insurance-product.insurance-product',
      'manyToMany',
      'api::insurance-product.insurance-product'
    >;
    complianceNotes: Attribute.RichText;
    coverage: Attribute.Decimal & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::insurance-product.insurance-product',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.RichText & Attribute.Required;
    disclaimerTemplates: Attribute.Relation<
      'api::insurance-product.insurance-product',
      'manyToMany',
      'api::disclaimer-template.disclaimer-template'
    >;
    features: Attribute.Component<'common.feature', true> & Attribute.Required;
    inclusionsExclusions: Attribute.Component<'common.inclusions-exclusions'>;
    isActive: Attribute.Boolean & Attribute.DefaultTo<true>;
    maximumAge: Attribute.Integer &
      Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      > &
      Attribute.DefaultTo<65>;
    minimumAge: Attribute.Integer &
      Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      > &
      Attribute.DefaultTo<18>;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    premiumRange: Attribute.Component<'common.premium-range'> &
      Attribute.Required;
    publishedAt: Attribute.DateTime;
    riders: Attribute.Component<'common.rider', true>;
    taxBenefits: Attribute.Text;
    type: Attribute.Enumeration<
      [
        'Term Insurance',
        'Health Insurance',
        'ULIP',
        'Endowment',
        'Whole Life',
        'Pension',
        'Travel',
        'Critical Illness'
      ]
    > &
      Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::insurance-product.insurance-product',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiIrdaiGuidelineIrdaiGuideline extends Schema.CollectionType {
  collectionName: 'irdai_guidelines';
  info: {
    description: 'IRDAI regulations and guidelines tracker';
    displayName: 'IRDAI Guideline';
    pluralName: 'irdai-guidelines';
    singularName: 'irdai-guideline';
  };
  options: {
    draftAndPublish: false;
    increments: true;
    timestamps: true;
  };
  attributes: {
    category: Attribute.Enumeration<
      [
        'Advertising',
        'Claims Management',
        'Underwriting',
        'Customer Service',
        'Complaints',
        'Data Protection',
        'Digital Business',
        'Transparency',
        'Governance'
      ]
    > &
      Attribute.Required;
    complianceChecklist: Attribute.Component<'common.checklist-item', true>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::irdai-guideline.irdai-guideline',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.RichText & Attribute.Required;
    documentFile: Attribute.Media<'files'>;
    documentUrl: Attribute.String;
    effectiveDate: Attribute.DateTime & Attribute.Required;
    expiryDate: Attribute.DateTime;
    guidelineCode: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    keyPoints: Attribute.Component<'common.key-point', true>;
    lastReviewedAt: Attribute.DateTime;
    relatedDisclaimers: Attribute.Relation<
      'api::irdai-guideline.irdai-guideline',
      'manyToMany',
      'api::disclaimer-template.disclaimer-template'
    >;
    relatedRules: Attribute.Relation<
      'api::irdai-guideline.irdai-guideline',
      'manyToMany',
      'api::compliance-rule.compliance-rule'
    >;
    reviewedBy: Attribute.Relation<
      'api::irdai-guideline.irdai-guideline',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    status: Attribute.Enumeration<
      ['Active', 'Superseded', 'Pending', 'Archived']
    > &
      Attribute.Required &
      Attribute.DefaultTo<'Active'>;
    title: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'api::irdai-guideline.irdai-guideline',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    version: Attribute.String & Attribute.Required;
  };
}

export interface ApiLeadLead extends Schema.CollectionType {
  collectionName: 'leads';
  info: {
    description: 'Customer leads from website forms';
    displayName: 'Lead';
    pluralName: 'leads';
    singularName: 'lead';
  };
  options: {
    increments: true;
    timestamps: true;
  };
  pluginOptions: {
    i18n: {
      localized: false;
    };
  };
  attributes: {
    assignedTo: Attribute.Relation<
      'api::lead.lead',
      'manyToOne',
      'plugin::users-permissions.user'
    >;
    consentGiven: Attribute.Boolean & Attribute.DefaultTo<false>;
    conversationHistory: Attribute.Component<'common.message', true>;
    coverageAmount: Attribute.Decimal;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'api::lead.lead', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    email: Attribute.Email & Attribute.Required;
    estimatedValue: Attribute.Decimal;
    followUpDate: Attribute.DateTime;
    insuranceType: Attribute.Enumeration<
      [
        'Term Insurance',
        'Health Insurance',
        'ULIP',
        'Endowment',
        'Not Sure',
        'Multiple'
      ]
    > &
      Attribute.Required;
    ipAddress: Attribute.String;
    lastContactedAt: Attribute.DateTime;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 150;
      }>;
    notes: Attribute.RichText;
    phone: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        maxLength: 20;
        minLength: 10;
      }>;
    priority: Attribute.Enumeration<['Low', 'Medium', 'High', 'Urgent']> &
      Attribute.DefaultTo<'Medium'>;
    source: Attribute.Enumeration<
      [
        'Website Form',
        'WhatsApp',
        'Email',
        'Phone',
        'Blog',
        'Comparison Tool',
        'Calculator',
        'Referral',
        'Other'
      ]
    > &
      Attribute.Required;
    status: Attribute.Enumeration<
      [
        'New',
        'Contacted',
        'Qualified',
        'Proposal Sent',
        'Converted',
        'Lost',
        'Do Not Contact'
      ]
    > &
      Attribute.Required &
      Attribute.DefaultTo<'New'>;
    tags: Attribute.Component<'common.tag', true>;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<'api::lead.lead', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    userAgent: Attribute.Text;
  };
}

export interface PluginContentReleasesRelease extends Schema.CollectionType {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    name: Attribute.String & Attribute.Required;
    releasedAt: Attribute.DateTime;
    scheduledAt: Attribute.DateTime;
    status: Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Attribute.Required;
    timezone: Attribute.String;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Schema.CollectionType {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Attribute.String & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::content-releases.release-action',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    entry: Attribute.Relation<
      'plugin::content-releases.release-action',
      'morphToOne'
    >;
    isEntryValid: Attribute.Boolean;
    locale: Attribute.String;
    release: Attribute.Relation<
      'plugin::content-releases.release-action',
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Attribute.Enumeration<['publish', 'unpublish']> & Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::content-releases.release-action',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginI18NLocale extends Schema.CollectionType {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Attribute.String & Attribute.Unique;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::i18n.locale',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    name: Attribute.String &
      Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::i18n.locale',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUploadFile extends Schema.CollectionType {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Attribute.String;
    caption: Attribute.String;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::upload.file',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    ext: Attribute.String;
    folder: Attribute.Relation<
      'plugin::upload.file',
      'manyToOne',
      'plugin::upload.folder'
    > &
      Attribute.Private;
    folderPath: Attribute.String &
      Attribute.Required &
      Attribute.Private &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    formats: Attribute.JSON;
    hash: Attribute.String & Attribute.Required;
    height: Attribute.Integer;
    mime: Attribute.String & Attribute.Required;
    name: Attribute.String & Attribute.Required;
    previewUrl: Attribute.String;
    provider: Attribute.String & Attribute.Required;
    provider_metadata: Attribute.JSON;
    related: Attribute.Relation<'plugin::upload.file', 'morphToMany'>;
    size: Attribute.Decimal & Attribute.Required;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::upload.file',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    url: Attribute.String & Attribute.Required;
    width: Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Schema.CollectionType {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Attribute.Relation<
      'plugin::upload.folder',
      'oneToMany',
      'plugin::upload.folder'
    >;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::upload.folder',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    files: Attribute.Relation<
      'plugin::upload.folder',
      'oneToMany',
      'plugin::upload.file'
    >;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    parent: Attribute.Relation<
      'plugin::upload.folder',
      'manyToOne',
      'plugin::upload.folder'
    >;
    path: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    pathId: Attribute.Integer & Attribute.Required & Attribute.Unique;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::upload.folder',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Schema.CollectionType {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String & Attribute.Required;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    role: Attribute.Relation<
      'plugin::users-permissions.permission',
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole extends Schema.CollectionType {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    description: Attribute.String;
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    type: Attribute.String & Attribute.Unique;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    users: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser extends Schema.CollectionType {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Attribute.Boolean & Attribute.DefaultTo<false>;
    confirmationToken: Attribute.String & Attribute.Private;
    confirmed: Attribute.Boolean & Attribute.DefaultTo<false>;
    createdAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.user',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Attribute.String;
    resetPasswordToken: Attribute.String & Attribute.Private;
    role: Attribute.Relation<
      'plugin::users-permissions.user',
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Attribute.DateTime;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.user',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    username: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface ContentTypes {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::blog-post.blog-post': ApiBlogPostBlogPost;
      'api::category.category': ApiCategoryCategory;
      'api::compliance-log.compliance-log': ApiComplianceLogComplianceLog;
      'api::compliance-rule.compliance-rule': ApiComplianceRuleComplianceRule;
      'api::disclaimer-template.disclaimer-template': ApiDisclaimerTemplateDisclaimerTemplate;
      'api::forbidden-word.forbidden-word': ApiForbiddenWordForbiddenWord;
      'api::insurance-company.insurance-company': ApiInsuranceCompanyInsuranceCompany;
      'api::insurance-product.insurance-product': ApiInsuranceProductInsuranceProduct;
      'api::irdai-guideline.irdai-guideline': ApiIrdaiGuidelineIrdaiGuideline;
      'api::lead.lead': ApiLeadLead;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
