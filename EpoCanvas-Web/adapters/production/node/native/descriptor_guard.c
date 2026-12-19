#define _GNU_SOURCE
#include <node_api.h>
#include <errno.h>
#include <fcntl.h>
#include <limits.h>
#include <stddef.h>
#include <stdint.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/un.h>
#include <unistd.h>

#ifndef __linux__
#error "This descriptor guard can be built on Linux only."
#endif

static napi_value reject(napi_env env, const char *code, const char *message) {
  napi_throw_error(env, code, message);
  return NULL;
}

static napi_value verify(napi_env env, napi_callback_info info) {
  size_t argc = 2;
  napi_value argv[2];
  if (napi_get_cb_info(env, info, &argc, argv, NULL, NULL) != napi_ok || argc != 1)
    return reject(env, "FD_ARGUMENT", "Exactly one inherited descriptor is required.");
  double number = 0;
  if (napi_get_value_double(env, argv[0], &number) != napi_ok || !(number >= 3 && number <= INT_MAX))
    return reject(env, "FD_ARGUMENT", "A non-stdio inherited descriptor is required.");
  const int fd = (int)number;
  if ((double)fd != number)
    return reject(env, "FD_ARGUMENT", "Descriptor must be an integer.");

  struct stat st;
  if (fstat(fd, &st) < 0 || !S_ISSOCK(st.st_mode))
    return reject(env, "FD_NOT_SOCKET", "Files, terminals and pipes cannot be ECIPC endpoints.");

  int domain = 0, type = 0, listening = 0;
  socklen_t length = sizeof(int);
  if (getsockopt(fd, SOL_SOCKET, SO_DOMAIN, &domain, &length) < 0 || domain != AF_UNIX)
    return reject(env, "FD_NOT_AF_UNIX", "TCP and other socket families are forbidden.");
  length = sizeof(int);
  if (getsockopt(fd, SOL_SOCKET, SO_TYPE, &type, &length) < 0 || type != SOCK_STREAM)
    return reject(env, "FD_NOT_STREAM", "Only SOCK_STREAM is admitted.");
  length = sizeof(int);
  if (getsockopt(fd, SOL_SOCKET, SO_ACCEPTCONN, &listening, &length) < 0 || listening != 0)
    return reject(env, "FD_LISTENER_FORBIDDEN", "A listener is not a private inherited socketpair endpoint.");

  struct sockaddr_un local, peer;
  socklen_t local_length = sizeof(local), peer_length = sizeof(peer);
  if (getsockname(fd, (struct sockaddr *)&local, &local_length) < 0 ||
      getpeername(fd, (struct sockaddr *)&peer, &peer_length) < 0)
    return reject(env, "FD_NOT_CONNECTED", "The inherited socket must already be connected.");
  if (local.sun_family != AF_UNIX || peer.sun_family != AF_UNIX ||
      local_length != offsetof(struct sockaddr_un, sun_path) ||
      peer_length != offsetof(struct sockaddr_un, sun_path))
    return reject(env, "FD_NAMED_ENDPOINT_FORBIDDEN", "Filesystem and abstract-named UNIX endpoints are forbidden.");

  int flags = fcntl(fd, F_GETFD);
  if (flags < 0 || fcntl(fd, F_SETFD, flags | FD_CLOEXEC) < 0 ||
      (fcntl(fd, F_GETFD) & FD_CLOEXEC) == 0)
    return reject(env, "FD_CLOEXEC_FAILED", "Cannot restore close-on-exec after deliberate inheritance.");

  napi_value result, value;
  if (napi_create_object(env, &result) != napi_ok)
    return reject(env, "FD_NATIVE_RESOURCE", "Cannot allocate descriptor evidence.");
  napi_create_int32(env, fd, &value); napi_set_named_property(env, result, "fd", value);
  napi_create_string_utf8(env, "AF_UNIX", NAPI_AUTO_LENGTH, &value); napi_set_named_property(env, result, "domain", value);
  napi_create_string_utf8(env, "SOCK_STREAM", NAPI_AUTO_LENGTH, &value); napi_set_named_property(env, result, "type", value);
  napi_get_boolean(env, true, &value); napi_set_named_property(env, result, "unnamedConnected", value);
  napi_get_boolean(env, true, &value); napi_set_named_property(env, result, "closeOnExec", value);
  return result;
}

static napi_value init(napi_env env, napi_value exports) {
  napi_value function;
  if (napi_create_function(env, "verifyInheritedSocketpair", NAPI_AUTO_LENGTH, verify, NULL, &function) != napi_ok)
    return reject(env, "FD_NATIVE_RESOURCE", "Cannot initialize descriptor guard.");
  napi_set_named_property(env, exports, "verifyInheritedSocketpair", function);
  return exports;
}
NAPI_MODULE(NODE_GYP_MODULE_NAME, init)
