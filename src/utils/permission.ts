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

export function hasPermission(userPermissions: string[], requiredPermission: string): boolean {
  return userPermissions.some((userPermission) => matchPermission(userPermission, requiredPermission));
}

export function hasAllPermissions(userPermissions: string[], requiredPermissions: string[]): boolean {
  return requiredPermissions.every((permission) => hasPermission(userPermissions, permission));
}

export function hasAnyPermission(userPermissions: string[], requiredPermissions: string[]): boolean {
  return requiredPermissions.some((permission) => hasPermission(userPermissions, permission));
}
