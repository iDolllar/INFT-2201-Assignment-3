function ownsResource(user, resource) {
  return resource.userId === user.userId;
}

module.exports = ownsResource;