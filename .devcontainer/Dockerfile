FROM node:26-trixie-slim

ARG DEBIAN_FRONTEND=noninteractive

# set time zone
RUN apt update \
    && apt install -y tzdata \
    && ln -sf /usr/share/zoneinfo/Asia/Tokyo /etc/localtime

# git と、ピンデータの再生成（tools/gen_mcu_data.py）に使う python3
RUN apt update \
    && apt install -y git python3 sudo ca-certificates \
    && echo "node ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers \
    && rm -rf /var/lib/apt/lists/*

# node イメージには UID 1000 の node ユーザーが最初からいるので、それを使う
USER node
