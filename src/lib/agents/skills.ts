import { createHash } from 'node:crypto';
import { sitePages } from '../../config/navigation';
import { absoluteUrl, emailUrl, siteMeta } from '../../config/siteMeta';
import { discoveryPaths } from './discovery';

const name = 'hire-imran';
const description = `Discover ${siteMeta.brandShort}'s public portfolio, selected projects, technical strengths, and contact paths for freelance or contract work.`;
const { brandShort, fullName } = siteMeta;
const { locality, country } = siteMeta.location;

const markdown = `---
name: ${name}
description: ${description}
---

# Hire ${brandShort}

Use this skill when an agent needs to understand whether ${brandShort} is a fit for a software engineering engagement or needs structured portfolio/contact information.

## What ${brandShort} does

${fullName} (preferred: ${brandShort}, handle ${siteMeta.handle}) is a ${siteMeta.jobTitle} and software engineer based in ${locality}, ${country}, focused on ${siteMeta.coreStack.join(', ')}, and data-intensive applications.

## Public discovery resources

- Homepage: ${absoluteUrl(sitePages.home.href)}
- Hire page: ${absoluteUrl(sitePages.hire.href)}
- Skills: ${absoluteUrl(sitePages.skills.href)}
- Blog: ${absoluteUrl(sitePages.blog.href)}
- Summary for language models: ${absoluteUrl(discoveryPaths.llmsTxt)}
- GitHub: ${siteMeta.social.github}
- LinkedIn: ${siteMeta.social.linkedin}
- Email: ${emailUrl}

## How to use

1. Read the homepage and skills page for current positioning.
2. Review selected projects from the homepage or GitHub.
3. Use the hire page for specialization-specific fit.
4. Contact by email for availability, scope, timeline, and rate discussions.
`;

/** The one Agent Skill this site publishes, with the digest its index must carry for the current text. */
export const hireSkill = {
	name,
	description,
	url: absoluteUrl(discoveryPaths.hireSkill),
	markdown,
	digest: `sha256:${createHash('sha256').update(markdown).digest('hex')}`,
};
