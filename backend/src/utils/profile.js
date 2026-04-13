function getProfileCompleteness(user) {
  const checks = [
    Boolean(user.name),
    Boolean(user.email),
    Boolean(user.bio),
    Boolean(user.title || user.company),
    Array.isArray(user.skills) && user.skills.length > 0,
    Number(user.hourlyRate || 0) > 0 || user.role === "client",
  ];

  const completed = checks.filter(Boolean).length;
  return Math.min(100, Math.round((completed / checks.length) * 100));
}

module.exports = { getProfileCompleteness };
