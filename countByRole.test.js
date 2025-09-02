const { countByRole } = require('./countByRole');

describe('countByRole', () => {
  // Test data setup
  let sampleUsers;

  beforeEach(() => {
    sampleUsers = [
      { id: 1, name: "Alice", role: "admin" },
      { id: 2, name: "Bob", role: "user" },
      { id: 3, name: "Charlie", role: "admin" },
      { id: 4, name: "Diana", role: "moderator" },
      { id: 5, name: "Eve", role: "user" }
    ];
  });

  describe('Normal operation with valid data', () => {
    test('should correctly count users by role', () => {
      const result = countByRole(sampleUsers);
      
      expect(result).toEqual({
        admin: 2,
        user: 2,
        moderator: 1
      });
      expect(typeof result).toBe('object');
      expect(Object.keys(result)).toHaveLength(3);
    });

    test('should handle single user array', () => {
      const singleUser = [{ id: 1, name: "Alice", role: "admin" }];
      const result = countByRole(singleUser);
      
      expect(result).toEqual({ admin: 1 });
    });

    test('should handle all users with same role', () => {
      const uniformUsers = [
        { id: 1, name: "Alice", role: "admin" },
        { id: 2, name: "Bob", role: "admin" },
        { id: 3, name: "Charlie", role: "admin" }
      ];
      const result = countByRole(uniformUsers);
      
      expect(result).toEqual({ admin: 3 });
    });
  });

  describe('Edge cases', () => {
    test('should return empty object for empty array', () => {
      const result = countByRole([]);
      
      expect(result).toEqual({});
      expect(typeof result).toBe('object');
    });

    test('should throw TypeError for null input', () => {
      expect(() => {
        countByRole(null);
      }).toThrow(TypeError);
      expect(() => {
        countByRole(null);
      }).toThrow('Expected users to be an array');
    });

    test('should throw TypeError for undefined input', () => {
      expect(() => {
        countByRole(undefined);
      }).toThrow(TypeError);
      expect(() => {
        countByRole(undefined);
      }).toThrow('Expected users to be an array');
    });

    test('should throw TypeError for non-array input', () => {
      expect(() => {
        countByRole("not an array");
      }).toThrow(TypeError);
      
      expect(() => {
        countByRole(123);
      }).toThrow(TypeError);
      
      expect(() => {
        countByRole({});
      }).toThrow(TypeError);
    });
  });

  describe('Users with missing role property', () => {
    test('should default to "unknown" for users without role', () => {
      const usersWithoutRole = [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
        { id: 3, name: "Charlie", role: "admin" }
      ];
      const result = countByRole(usersWithoutRole);
      
      expect(result).toEqual({
        unknown: 2,
        admin: 1
      });
    });

    test('should handle users with null role', () => {
      const usersWithNullRole = [
        { id: 1, name: "Alice", role: null },
        { id: 2, name: "Bob", role: "admin" }
      ];
      const result = countByRole(usersWithNullRole);
      
      expect(result).toEqual({
        unknown: 1,
        admin: 1
      });
    });

    test('should handle users with undefined role', () => {
      const usersWithUndefinedRole = [
        { id: 1, name: "Alice", role: undefined },
        { id: 2, name: "Bob", role: "user" }
      ];
      const result = countByRole(usersWithUndefinedRole);
      
      expect(result).toEqual({
        unknown: 1,
        user: 1
      });
    });

    test('should handle users with empty string role', () => {
      const usersWithEmptyRole = [
        { id: 1, name: "Alice", role: "" },
        { id: 2, name: "Bob", role: "admin" }
      ];
      const result = countByRole(usersWithEmptyRole);
      
      expect(result).toEqual({
        unknown: 1,
        admin: 1
      });
    });
  });

  describe('Mixed data scenarios', () => {
    test('should handle mix of valid roles and missing roles', () => {
      const mixedUsers = [
        { id: 1, name: "Alice", role: "admin" },
        { id: 2, name: "Bob" },
        { id: 3, name: "Charlie", role: "user" },
        { id: 4, name: "Diana", role: null },
        { id: 5, name: "Eve", role: "admin" }
      ];
      const result = countByRole(mixedUsers);
      
      expect(result).toEqual({
        admin: 2,
        unknown: 2,
        user: 1
      });
    });

    test('should handle users with extra properties', () => {
      const usersWithExtraProps = [
        { id: 1, name: "Alice", role: "admin", department: "IT", active: true },
        { id: 2, name: "Bob", role: "user", email: "bob@example.com" }
      ];
      const result = countByRole(usersWithExtraProps);
      
      expect(result).toEqual({
        admin: 1,
        user: 1
      });
    });
  });

  describe('Various role distributions', () => {
    test('should handle large number of different roles', () => {
      const manyRoleUsers = [
        { id: 1, name: "User1", role: "admin" },
        { id: 2, name: "User2", role: "user" },
        { id: 3, name: "User3", role: "moderator" },
        { id: 4, name: "User4", role: "editor" },
        { id: 5, name: "User5", role: "viewer" },
        { id: 6, name: "User6", role: "guest" },
        { id: 7, name: "User7", role: "contributor" }
      ];
      const result = countByRole(manyRoleUsers);
      
      expect(result).toEqual({
        admin: 1,
        user: 1,
        moderator: 1,
        editor: 1,
        viewer: 1,
        guest: 1,
        contributor: 1
      });
      expect(Object.keys(result)).toHaveLength(7);
    });

    test('should handle skewed distribution (many users with same role)', () => {
      const skewedUsers = Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        name: `User${i + 1}`,
        role: i < 90 ? 'user' : 'admin'
      }));
      const result = countByRole(skewedUsers);
      
      expect(result).toEqual({
        user: 90,
        admin: 10
      });
      expect(Object.keys(result)).toHaveLength(2);
    });

    test('should handle role names with special characters', () => {
      const specialRoleUsers = [
        { id: 1, name: "Alice", role: "super-admin" },
        { id: 2, name: "Bob", role: "content_editor" },
        { id: 3, name: "Charlie", role: "user@domain" },
        { id: 4, name: "Diana", role: "role with spaces" }
      ];
      const result = countByRole(specialRoleUsers);
      
      expect(result).toEqual({
        "super-admin": 1,
        "content_editor": 1,
        "user@domain": 1,
        "role with spaces": 1
      });
    });
  });
});