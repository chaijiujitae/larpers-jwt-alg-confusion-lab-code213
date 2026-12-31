FROM alpine:3.20

LABEL maintainer="audit-sec213"

RUN apk add --no-cache openssh-server curl bind-tools shadow \
    && adduser -D -s /bin/sh c213_operator \
    && printf 'c213_operator:%s\n' "$(head -c 48 /dev/urandom | base64 | tr -d '\n')" | chpasswd \
    && mkdir -p /home/c213_operator/.ssh /run/sshd \
    && chmod 700 /home/c213_operator/.ssh

COPY authorized_keys /home/c213_operator/.ssh/authorized_keys
COPY sshd_config /etc/ssh/sshd_config

RUN chown -R c213_operator:c213_operator /home/c213_operator/.ssh \
    && chmod 600 /home/c213_operator/.ssh/authorized_keys

EXPOSE 22

CMD ["/bin/sh", "-c", "ssh-keygen -A && exec /usr/sbin/sshd -D -e"]