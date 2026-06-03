/**
 * 匹配单个权限，支持 sys:module:action 格式的通配符
 * @param userPermission - 用户拥有的权限，如 "sys:admin:*"、"sys:user:view"
 * @param requiredPermission - 需要的权限，如 "sys:admin:update"、"sys:*:*"
 * @returns 是否匹配
 * @remarks
 * 权限格式为 `sys:module:action`，三段用冒号分隔。
 * `*` 代表通配符，可匹配该位置的任意值：
 * - `sys:admin:*` 匹配 `sys:admin:update`、`sys:admin:delete` 等
 * - `sys:*:*` 匹配 `sys` 系统下的所有权限
 * - `*:*:*` 匹配所有权限
 * 权限段数量必须一致，否则不匹配（如 `sys:admin` 不匹配 `sys:admin:delete`）
 */
export function matchPermission(userPermission: string, requiredPermission: string): boolean {
  const userParts = userPermission.split(':');
  const requiredParts = requiredPermission.split(':');
  const maxLength = Math.max(userParts.length, requiredParts.length);

  for (let i = 0; i < maxLength; i++) {
    const userPart = userParts[i];
    const requiredPart = requiredParts[i];

    if (userPart === undefined || requiredPart === undefined) {
      return false;
    }

    if (userPart === '*' || requiredPart === '*') {
      continue;
    }

    if (userPart !== requiredPart) {
      return false;
    }
  }

  return true;
}

/**
 * 检查用户是否拥有指定权限（支持通配符）
 * @param userPermissions - 用户拥有的权限列表
 * @param requiredPermission - 需要的权限
 * @returns 用户是否拥有该权限
 */
export function hasPermission(userPermissions: string[], requiredPermission: string): boolean {
  return userPermissions.some((userPermission) => matchPermission(userPermission, requiredPermission));
}

/**
 * 检查用户是否拥有所有指定权限（支持通配符）
 * @param userPermissions - 用户拥有的权限列表
 * @param requiredPermissions - 需要的权限列表
 * @returns 用户是否拥有所有权限
 * @remarks 当 requiredPermissions 为空数组时返回 true，表示没有权限要求
 */
export function hasAllPermissions(userPermissions: string[], requiredPermissions: string[]): boolean {
  return requiredPermissions.every((permission) => hasPermission(userPermissions, permission));
}

/**
 * 检查用户是否拥有任一指定权限（支持通配符）
 * @param userPermissions - 用户拥有的权限列表
 * @param requiredPermissions - 需要的权限列表
 * @returns 用户是否拥有任一权限
 * @remarks 当 requiredPermissions 为空数组时返回 false，表示没有可匹配的权限
 */
export function hasAnyPermission(userPermissions: string[], requiredPermissions: string[]): boolean {
  return requiredPermissions.some((permission) => hasPermission(userPermissions, permission));
}
