const groups=['Веб и мультимедиа','Транспорт','Адресация и маршрутизация','Службы сети','Канальный доступ','Почта и файлы','Защита и посредники'];
const raw=`HTTP|0|7|Запрос и ответ для передачи веб-ресурсов|GET → 200 OK → тело ответа|TCP,DNS,HTTPS
HTTPS|0|7|HTTP через защищённый транспорт|DNS → TCP → TLS → HTTP (для HTTP/1.1)|HTTP,TLS,TCP,QUIC
WebSocket|0|7|Двусторонний обмен сообщениями в постоянном соединении|HTTP Upgrade → 101 → кадры|HTTP,TCP,TLS
WebRTC|0|7|Передача медиа между участниками в реальном времени|Сигнализация → ICE → DTLS → SRTP|UDP,IP
SIP|0|7|Управление сеансами связи|INVITE → 200 OK → ACK → BYE|UDP,TCP
RTSP|0|7|Управление медиапотоком|DESCRIBE → SETUP → PLAY|TCP,UDP
RTMP|0|7|Передача потокового аудио и видео|Соединение → согласование → публикация|TCP
QUIC|1|4|Защищённый мультиплексированный транспорт поверх UDP|Initial → Handshake → данные потоков|UDP,TLS,HTTPS
TCP|1|4|Надёжный упорядоченный поток байтов|SYN → SYN-ACK → ACK → данные|IP,HTTP,TLS
UDP|1|4|Датаграммы без гарантии доставки|Отправка датаграммы → возможный ответ|IP,DNS,QUIC
IP|2|3|Логическая адресация и доставка пакетов между сетями|Адрес назначения → выбор следующего узла → пересылка|Ethernet,TCP,UDP,ICMP
BGP|2|7|Обмен маршрутами между автономными системами|TCP → OPEN → KEEPALIVE → UPDATE|TCP,IP
IPv6|2|3|128-битная адресация и маршрутизация|Router Solicitation → Router Advertisement → настройка|IP,ICMP,Ethernet
DNS|3|7|Преобразование доменного имени в записи, например IP-адрес|Запрос → рекурсивный поиск при необходимости → ответ|UDP,TCP,HTTP
DNS over HTTPS|3|7|DNS-запросы через HTTPS|TLS → HTTP-запрос с DNS → ответ|DNS,HTTPS
DNSSEC|3|7|Проверка подлинности и целостности DNS-данных|Получение записей и подписей → проверка цепочки доверия|DNS
DHCP|3|7|Автоматическая выдача сетевых параметров IPv4|Discover → Offer → Request → ACK|UDP,IP
ICMP|2|3|Диагностические и служебные сообщения IP|Echo Request → Echo Reply (пример ping)|IP,IPv6
IGMP|2|3|Управление членством в группах IPv4 multicast|Query → Membership Report|IP
NTP|3|7|Синхронизация часов по сети|Запрос с меткой времени → ответ → оценка смещения|UDP,IP
Ethernet|4|2|Передача кадров в локальной сети|Кадр с MAC-адресами → коммутатор → получатель|IP,IPv6
PPPoE|4|2|Передача PPP через Ethernet|PADI → PADO → PADR → PADS|Ethernet,IP
Wi-Fi|4|2|Беспроводной доступ к локальной сети|Поиск сети → ассоциация → согласование защиты|WPA3,IP,DHCP
WPA3|4|2|Защита беспроводной сети|SAE (Personal) → ассоциация → согласование ключей|Wi-Fi
RADIUS|4|7|Централизованная аутентификация и авторизация доступа|Access-Request → Access-Accept или Reject|UDP,Wi-Fi
Captive Portal|4|7|Веб-страница для допуска к сети|Подключение → проверка доступа → вход → разрешение|Wi-Fi,HTTP,HTTPS
SMTP|5|7|Отправка и пересылка электронной почты|EHLO → MAIL FROM → RCPT TO → DATA|TCP,DNS,TLS
POP3|5|7|Получение писем с сервера|Авторизация → LIST → RETR|TCP,TLS
IMAP|5|7|Работа с почтовыми папками на сервере|LOGIN → SELECT → FETCH|TCP,TLS,SMTP
FTP|5|7|Передача файлов с отдельным каналом данных|Соединение управления → USER/PASS → RETR|TCP
SMB|5|7|Сетевой доступ к файлам и ресурсам|NEGOTIATE → SESSION_SETUP → TREE_CONNECT|TCP
SSH|6|7|Защищённый удалённый доступ|Согласование алгоритмов → обмен ключами → аутентификация|TCP,IP
TLS|6|6|Шифрование, целостность и аутентификация канала|ClientHello → ServerHello → проверка сертификата → Finished (типичный TLS 1.3)|TCP,HTTPS,QUIC
HTTP Proxy|6|7|Посредник для HTTP-запросов|Клиент → прокси → сервер → ответ|HTTP,HTTPS
SOCKS5|6|5|Посредник для транспортных соединений|Согласование метода → CONNECT → передача|TCP,UDP
Reverse Proxy|6|7|Посредник перед серверными приложениями|Запрос → прокси → backend → ответ|HTTP,HTTPS,TLS
WireGuard|6|3|VPN с зашифрованными IP-пакетами поверх UDP|Handshake initiation → response → transport data|UDP,IP
IPsec|6|3|Защита IP-трафика|IKEv2 согласование → ESP защищённые пакеты|IP,UDP
Modbus|0|7|Обмен данными с промышленными устройствами|Запрос чтения регистров → ответ|TCP,IP`;
const protocols=raw.split('\n').map(line=>{const [name,group,layer,desc,steps,links]=line.split('|');return {name,group:+group,layer,desc,steps:steps.split(' → '),links:links.split(',')}});
