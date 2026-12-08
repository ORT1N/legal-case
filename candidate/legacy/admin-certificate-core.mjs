const SECTION_END = Object.freeze({ claim:'function openCertificateModal', profile:'function initRegistrationAndProfile', viewer:'function renderFAQ' });

function section(source, start, end) {
  const from = source.indexOf(start);
  if (from < 0) return '';
  const to = source.indexOf(end, from + start.length);
  return to < 0 ? '' : source.slice(from, to);
}

export function summarizeCertificateSafety({ app = '' } = {}) {
  const claim = section(app, 'function handleAutoCertificateClaim()', SECTION_END.claim);
  const profile = section(app, 'function openProfileModal()', SECTION_END.profile);
  const viewer = section(app, 'function openCertificateModal(cert)', SECTION_END.viewer);
  const disabledIssue = /Verified certificates are not available yet/.test(claim)
    && !/certificates\.unshift|saveCertificates\(|certId:/.test(claim)
    && /claimBtn\.style\.display = 'none'/.test(section(app, 'function updateScoreDisplay()', 'function handleAutoCertificateClaim'))
    && /claimBtn\.onclick = null/.test(section(app, 'function updateScoreDisplay()', 'function handleAutoCertificateClaim'));
  const legacyRecordsPreserved = /Earlier local records/.test(profile)
    && /not server-verified/.test(profile)
    && /These are browser-stored records, not official certificates/.test(profile)
    && !/state\.certificates\.(?:unshift|splice|delete)/.test(profile);
  const viewerTruth = /NOT AN OFFICIAL CERTIFICATE/.test(viewer)
    && /this browser’s local storage/.test(viewer)
    && !/Настоящим подтверждается/.test(viewer);
  const maskedIdentity = /profileIin\.slice\(-4\)/.test(profile)
    && /storedIin\.slice\(-4\)/.test(viewer)
    && /IIN \(masked\)/.test(viewer);
  const escapedFields = ['cert.fio', 'cert.certId', 'cert.org', 'cert.accuracy', 'cert.reason']
    .every(field => viewer.includes(`escapeHtml(String(${field}`));
  const noCertificateWrites = !/state\.certificates\.(?:unshift|splice|push|delete)|saveCertificates\(/.test(`${claim}\n${profile}\n${viewer}`);
  const checks = [
    { id:'disabledIssue', passed:disabledIssue, value:disabledIssue ? 'blocked' : 'review' },
    { id:'legacyRecordsPreserved', passed:legacyRecordsPreserved, value:legacyRecordsPreserved ? 'preserved' : 'review' },
    { id:'viewerTruth', passed:viewerTruth, value:viewerTruth ? 'disclosed' : 'review' },
    { id:'maskedIdentity', passed:maskedIdentity, value:maskedIdentity ? 'masked' : 'review' },
    { id:'escapedFields', passed:escapedFields, value:escapedFields ? 'escaped' : 'review' },
    { id:'noCertificateWrites', passed:noCertificateWrites, value:noCertificateWrites ? 'read-only' : 'review' }
  ];
  return { disabledIssue, legacyRecordsPreserved, viewerTruth, maskedIdentity, escapedFields, noCertificateWrites, checks, passedCount:checks.filter(item=>item.passed).length, totalCount:checks.length, ready:checks.every(item=>item.passed) };
}
