#use the official node.js image 
FROM node:18-alpine
#Setup 
WORKDIR /


COPY package*.json ./

RUN npm install


COPY . .


#expose our port service 
EXPOSE 3000


#Start the application
CMD ["node","app.js"]