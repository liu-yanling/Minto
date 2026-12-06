/* Minto 桌面图标启动器（原生 Mach-O）。
 * 编译型可执行文件，macOS 才会把「完全磁盘访问权限」记到 App 本身；
 * 未授权时回退到「终端」执行 启动.command。 */
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>

#define PROJ     "/Users/zzymima0000/Documents/ChatGPT/New project/MxPage"
#define LAUNCHER PROJ "/scripts/desktop_launcher.sh"
#define CMD      PROJ "/scripts/启动.command"

static int run_and_wait(const char *path, char *const argv[]) {
    pid_t pid = fork();
    if (pid < 0) return 1;
    if (pid == 0) { execv(path, argv); _exit(127); }
    int status = 0;
    if (waitpid(pid, &status, 0) < 0) return 1;
    return 0;
}

int main(void) {
    if (access(LAUNCHER, R_OK) == 0) {
        char *argv[] = {"/bin/bash", LAUNCHER, NULL};
        return run_and_wait("/bin/bash", argv);
    }
    char *argv[] = {"/usr/bin/open", CMD, NULL};
    return run_and_wait("/usr/bin/open", argv);
}
