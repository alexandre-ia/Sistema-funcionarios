# Usa a imagem oficial do Nginx como base
FROM nginx:stable-alpine

# Remove o arquivo de configuração padrão
RUN rm /etc/nginx/conf.d/default.conf

# Copia o arquivo de configuração Nginx personalizado
COPY nginx.conf /etc/nginx/conf.d/

# Copia os arquivos da aplicação para o diretório de serviço do Nginx
COPY . /usr/share/nginx/html

# A porta 80 é a porta padrão do Nginx
EXPOSE 80

# O comando padrão do Nginx já inicia o servidor
CMD ["nginx", "-g", "daemon off;"]


# docker build -t sistema-funcionarios .
# docker run -d -p 8080:80 --name funcionarios-app sistema-funcionarios
