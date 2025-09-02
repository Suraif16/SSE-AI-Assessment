/**
 * Counts the number of users grouped by their role.
 * Users without a role property are counted under 'unknown'.
 * 
 * @param {Array<{id: number, name: string, role?: string}>} users - Array of user objects
 * @param {number} users[].id - Unique identifier for the user
 * @param {string} users[].name - Display name of the user
 * @param {string} [users[].role] - Optional role of the user (defaults to 'unknown' if not provided)
 * @returns {Object<string, number>} Object mapping role names to their respective counts
 * 
 * @example
 * const users = [
 *   { id: 1, name: "Alice", role: "admin" },
 *   { id: 2, name: "Bob", role: "user" },
 *   { id: 3, name: "Charlie" }, // no role
 *   { id: 4, name: "David", role: "admin" }
 * ];
 * 
 * console.log(countByRole(users));
 * // Output: { admin: 2, user: 1, unknown: 1 }
 * 
 * @throws {TypeError} Throws if users parameter is not an array
 */
function countByRole(users) {
  // Input validation
  if (!Array.isArray(users)) {
    throw new TypeError('Expected users to be an array');
  }

  return users.reduce((roleCounts, user) => {
    const role = user?.role || 'unknown';
    roleCounts[role] = (roleCounts[role] || 0) + 1;
    return roleCounts;
  }, {});
}

module.exports = { countByRole };