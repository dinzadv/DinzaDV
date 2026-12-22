/* DinzaDV · i18n (es/en). Español por defecto; inglés manual (menú ⋯) o automático por país/idioma. */
(function(){
'use strict';
var KEY='dz_lang';
var EN_TZ=/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana\/.*|Kentucky\/.*|Menominee|North_Dakota\/.*|Juneau|Sitka|Nome|Yakutat|Metlakatla|Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Glace_Bay|Goose_Bay|Whitehorse|Iqaluit|Nassau|Barbados|Jamaica|Port_of_Spain)|Pacific\/(Honolulu|Auckland|Chatham|Guam)|Europe\/(London|Dublin|Belfast|Jersey|Guernsey|Isle_of_Man)|Australia\/.*|Africa\/Johannesburg|Asia\/Singapore|US\/.*|Canada\/.*|Eire|GB|NZ)$/;
var ES_TZ=/^(America\/(Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Matamoros|Ojinaga|Bahia_Banderas|Tijuana|Bogota|Lima|Santiago|Argentina\/.*|Buenos_Aires|Caracas|Guayaquil|La_Paz|Asuncion|Montevideo|Costa_Rica|Guatemala|El_Salvador|Tegucigalpa|Managua|Panama|Havana|Santo_Domingo|Puerto_Rico)|Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta)$/;
function detect(){
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  if(tz==='America/Montreal'||tz==='America/Puerto_Rico')return tz==='America/Puerto_Rico'?'es':'en';
  if(EN_TZ.test(tz))return'en';
  if(ES_TZ.test(tz))return'es';
  var l='';try{l=(navigator.languages&&navigator.languages[0])||navigator.language||''}catch(e){}
  return /^en/i.test(l)?'en':'es';
}
var lang='es';
try{var sv=localStorage.getItem(KEY);lang=(sv==='en'||sv==='es')?sv:detect()}catch(e){lang=detect()}
var loc=lang==='en'?'en-US':'es-MX';
document.documentElement.lang=lang;

var D=/*DICT*/{
"Juegos": "Games",
"Hola": "Hello",
", soy DinzaDV un desarrollador web como desarrollador de Add-Ons de Minecraft Bedrock que puedes contar para crear tus futuros proyectos.": ", I'm DinzaDV, a web developer and Minecraft Bedrock Add-On developer you can count on to build your future projects.",
"Visitantes": "Visitors",
"8 Años": "8 Years",
"Experiencia": "Experience",
"Tiene 8 Años desarrollando contenido Web": "Has 8 years of experience developing Web content",
"Galería": "Gallery",
"Reseñas": "Reviews",
"Ver Todas": "See All",
"Aún no hay reseñas": "No reviews yet",
"Comisiones": "Commissions",
"Comisión de Add-Ons": "Add-On Commission",
"Add-Ons para Minecraft Bedrock: ítems, entidades, scripts y animaciones a tu medida.": "Add-Ons for Minecraft Bedrock: items, entities, scripts and animations tailored to you.",
"Comprar": "Buy",
"Comisión de Web": "Web Commission",
"Páginas web modernas y responsivas hechas con HTML, CSS y JavaScript.": "Modern, responsive web pages built with HTML, CSS and JavaScript.",
"Comisión de Modelo 3D": "3D Model Commission",
"Modelos 3D y texturas listos para usar en tus proyectos de Minecraft.": "3D models and textures ready to use in your Minecraft projects.",
"Experiencia: Media": "Experience: Medium",
"Comisión de Bots De Discord": "Discord Bot Commission",
"Bots de Discord a tu medida: comandos, moderación, tickets y automatizaciones para tu servidor.": "Custom Discord bots: commands, moderation, tickets and automations for your server.",
"Características": "Features",
"Eficiencia": "Efficiency",
"Código limpio, rápido y ligero.": "Clean, fast and lightweight code.",
"Tiempo": "Time",
"Entregas puntuales y acordadas.": "On-time, agreed deliveries.",
"Compras Seguras": "Safe Purchases",
"Trato y pago claros en cada pedido.": "Clear terms and payment on every order.",
"Seguridad": "Security",
"Tus proyectos y datos protegidos.": "Your projects and data, protected.",
"Confiable": "Reliable",
"Perfil verificado y reseñas reales.": "Verified profile and real reviews.",
"Comunicación": "Communication",
"Respuesta directa y seguimiento.": "Direct replies and follow-up.",
"Personalizable": "Customizable",
"Cada trabajo a tu medida.": "Every job tailored to you.",
"Calidad": "Quality",
"Detalles cuidados de principio a fin.": "Careful attention to detail from start to finish.",
"Lenguajes": "Languages",
"Términos y condiciones": "Terms and Conditions",
"DinzaDV. Todos los derechos reservados.": "DinzaDV. All rights reserved.",
"Opciones": "Options",
"Compartir": "Share",
"Envía este perfil": "Send this profile",
"Contactar": "Contact",
"Facturas": "Invoices",
"Tus proyectos terminados": "Your finished projects",
"Donar": "Donate",
"Apóyame en Ko-fi": "Support me on Ko-fi",
"Correo": "Email",
"Más": "More",
"Copiar": "Copy",
"Respondo por correo": "I reply by email",
"Enviar correo": "Send email",
"Sé el primero en contar tu experiencia.": "Be the first to share your experience.",
"1. Quién ofrece este sitio": "1. Who offers this site",
"Este sitio es el perfil y portafolio de DinzaDV (“el Desarrollador”), que ofrece servicios de desarrollo de Add-Ons para Minecraft Bedrock, páginas web, modelos 3D y bots de Discord. Al usar el sitio o enviar un pedido aceptas estos términos. Si no estás de acuerdo, deja de usarlo.": "This site is the profile and portfolio of DinzaDV (“the Developer”), who offers development services for Minecraft Bedrock Add-Ons, web pages, 3D models and Discord bots. By using the site or placing an order you accept these terms. If you do not agree, stop using it.",
"2. Uso permitido": "2. Permitted use",
"Debes ser mayor de edad o contar con permiso de tu madre, padre o tutor. No uses el sitio para actividades ilegales, para dañarlo o para abusar del sistema de pedidos, cupones o negociación.": "You must be of legal age or have permission from your parent or guardian. Do not use the site for illegal activities, to damage it, or to abuse the order, coupon or negotiation system.",
"3. Pedidos y precio": "3. Orders and price",
"Al enviar un pedido, el Desarrollador lo revisa y, si lo aprueba, le asigna un precio según lo que pediste. Ese precio es el que ves en la pantalla de confirmación: puede ajustarse mientras no hayas enviado tu comprobante, y siempre verás el cambio reflejado antes de pagar. Enviar un pedido no obliga a ninguna de las partes hasta que el pago se confirme.": "When you submit an order, the Developer reviews it and, if approved, assigns a price based on what you requested. That price is the one you see on the confirmation screen: it may be adjusted as long as you have not sent your payment proof, and you will always see the change reflected before paying. Submitting an order does not bind either party until the payment is confirmed.",
"4. Cupones y negociación": "4. Coupons and negotiation",
"Los cupones pueden tener vigencia limitada o ser permanentes, se usan uno por pedido, no se combinan con un precio negociado y pueden cambiarse o retirarse. Las ofertas de precio se evalúan sin garantía de aceptación. Si aceptas un precio negociado o una contraoferta, ese es el precio que pagas.": "Coupons may have a limited validity or be permanent, are used one per order, cannot be combined with a negotiated price, and may be changed or withdrawn. Price offers are evaluated with no guarantee of acceptance. If you accept a negotiated price or a counteroffer, that is the price you pay.",
"5. Pagos externos": "5. External payments",
"Todos los pagos se hacen fuera de este sitio, por transferencia o depósito a una cuenta de Nu México. Esta web no procesa pagos, no recibe dinero y no pide ni guarda números de tarjeta, contraseñas ni claves bancarias. Solo muestra los datos para que tú hagas la operación en tu banco, tu app o un comercio. Revisa CLABE, monto y concepto antes de pagar: una transferencia hecha a datos mal capturados puede no ser reversible. Las comisiones de tu banco o del comercio corren por tu cuenta. El Desarrollador nunca te pedirá tus claves.": "All payments are made outside this site, by transfer or deposit to a Nu México account. This website does not process payments, does not receive money, and does not ask for or store card numbers, passwords or banking credentials. It only shows you the details so you can make the transaction in your bank, your app or a store. Check the CLABE, amount and reference before paying: a transfer sent to wrongly entered details may not be reversible. Fees charged by your bank or the store are your responsibility. The Developer will never ask for your credentials.",
"6. Comprobante y verificación del pago": "6. Payment proof and verification",
"Después de pagar, sube tu comprobante. El Desarrollador verifica manualmente que el pago llegó por el monto y concepto correctos y puede responder de tres formas:": "After paying, upload your proof. The Developer manually verifies that the payment arrived for the correct amount and reference and can respond in three ways:",
"Aprobar": "Approve",
"(el pago llegó: se emite tu factura y empieza el desarrollo),": "(the payment arrived: your invoice is issued and development begins),",
"Reenviar": "Resend",
"(no se pudo verificar tu comprobante o factura de pago: debes volver a subirlo, más claro o completo) o": "(your payment proof or receipt could not be verified: you must upload it again, clearer or more complete) or",
"Rechazado": "Rejected",
"(el pago nunca llegó: debes realizar el pago nuevamente o contactar con Soporte). Mientras no se apruebe el pago, el trabajo no inicia. Conserva tu comprobante original.": "(the payment never arrived: you must make the payment again or contact Support). Until the payment is approved, work does not begin. Keep your original proof.",
"7. Entrega y garantía de 10 días": "7. Delivery and 10-day warranty",
"Al terminar recibes un enlace de descarga y una factura. Desde la fecha de entrega tienes 10 días para reportar errores de funcionamiento respecto a lo acordado, y se corrigen sin costo. La garantía no cubre cambios o ampliaciones fuera de lo acordado, daños por modificaciones hechas por ti o por terceros, mal uso, ni fallos causados por actualizaciones de Minecraft, navegadores u otros servicios de terceros posteriores a la entrega.": "When finished you receive a download link and an invoice. From the delivery date you have 10 days to report functional errors compared with what was agreed, and they are fixed at no cost. The warranty does not cover changes or additions beyond what was agreed, damage from modifications made by you or third parties, misuse, or failures caused by updates to Minecraft, browsers or other third-party services after delivery.",
"8. Proyecto en curso, pospuesto y cancelado": "8. Project in progress, postponed and cancelled",
"Cuando tu pago se aprueba, tu proyecto queda": "When your payment is approved, your project is",
"en curso": "in progress",
". Si el trabajo va a tardar más de lo habitual, el Desarrollador puede marcarlo como": ". If the work is going to take longer than usual, the Developer may mark it as",
"pospuesto": "postponed",
": verás un aviso amarillo y el proyecto sigue adelante sin que debas hacer nada. Si el Desarrollador cancela la comisión estando en curso, verás una X y el aviso de que la comisión fue cancelada, y se te devolverá el dinero que pagaste. Para coordinar la devolución, escribe a Soporte con el código de tu pedido.": ": you will see a yellow notice and the project moves forward without you having to do anything. If the Developer cancels the commission while it is in progress, you will see an X and a notice that the commission was cancelled, and the money you paid will be refunded. To arrange the refund, write to Support with your order code.",
"9. Cancelaciones y reembolsos": "9. Cancellations and refunds",
"Puedes cancelar un pedido sin costo antes de pagar. Si el Desarrollador cancela tu comisión una vez en curso, se te devuelve el monto que pagaste. Si pagaste y quieres cancelar tú, escribe a Soporte: se revisa según el avance del trabajo y se devuelve la parte proporcional no trabajada. Si el pago es rechazado porque nunca llegó, no hay nada que reembolsar. Un pedido entregado solo se reembolsa si no cumple lo acordado y no pudo corregirse dentro de la garantía. Todo esto es sin perjuicio de los derechos que te otorgue la ley aplicable.": "You can cancel an order at no cost before paying. If the Developer cancels your commission once it is in progress, the amount you paid is refunded. If you paid and want to cancel yourself, write to Support: it is reviewed according to the progress of the work and the proportional part not worked is refunded. If the payment is rejected because it never arrived, there is nothing to refund. A delivered order is only refunded if it does not meet what was agreed and could not be fixed within the warranty. All of this is without prejudice to the rights granted to you by applicable law.",
"10. Propiedad intelectual": "10. Intellectual property",
"Cuando pagas el pedido completo recibes el derecho de usar lo entregado en tu proyecto. El Desarrollador conserva sus herramientas y su código base reutilizable, y puede mostrar el trabajo en su portafolio salvo que pidas lo contrario por escrito antes de la entrega. Declaras tener derecho a usar las imágenes, textos y modelos que aportes. Minecraft es una marca de Mojang y Microsoft, y este sitio no está afiliado a ellas. Los logos de terceros pertenecen a sus dueños.": "When you pay for the full order you receive the right to use the delivered work in your project. The Developer keeps their tools and reusable base code, and may show the work in their portfolio unless you request otherwise in writing before delivery. You declare that you have the right to use the images, texts and models you provide. Minecraft is a trademark of Mojang and Microsoft, and this site is not affiliated with them. Third-party logos belong to their owners.",
"11. Contenido no permitido": "11. Prohibited content",
"No se aceptan pedidos de malware, fraudes, trampas que perjudiquen a otras personas, contenido ilegal, que infrinja derechos de autor o que discrimine o dañe a otros. El Desarrollador puede rechazar o cancelar esos pedidos y devolver lo pagado.": "Orders for malware, fraud, cheats that harm other people, illegal content, content that infringes copyright, or that discriminates against or harms others are not accepted. The Developer may reject or cancel such orders and refund what was paid.",
"12. Facturas": "12. Invoices",
"La sección Facturas muestra los pedidos terminados que se guardan en tu propio dispositivo. Son comprobantes informativos del servicio y no sustituyen un comprobante fiscal (CFDI). Si necesitas uno, solicítalo por correo.": "The Invoices section shows the finished orders stored on your own device. They are informational receipts for the service and do not replace a tax receipt (CFDI). If you need one, request it by email.",
"13. Responsabilidad": "13. Liability",
"El sitio se ofrece tal cual y no se garantiza que esté siempre disponible. La responsabilidad total del Desarrollador se limita al monto pagado por el pedido, salvo lo que la ley no permita limitar. No es responsable de bancos, comercios, enlaces externos ni de pérdidas por datos de pago mal capturados por el usuario.": "The site is provided as is and is not guaranteed to be always available. The Developer's total liability is limited to the amount paid for the order, except where the law does not allow limiting it. They are not responsible for banks, stores, external links, or losses caused by payment details wrongly entered by the user.",
"14. Inicio de sesión y reseñas": "14. Sign-in and reviews",
"Para dejar una reseña debes iniciar sesión con Discord o Google y tener al menos una compra con el pago aprobado. Solo se permite": "To leave a review you must sign in with Discord or Google and have at least one purchase with an approved payment. Only",
"una reseña por persona": "one review per person",
"(una por cuenta). Al iniciar sesión autorizas que el sitio lea tu nombre público y tu correo desde tu cuenta de Discord o Google; no recibimos ni vemos tu contraseña, que solo se escribe en el sitio de Discord o Google. Tu reseña muestra públicamente tu nombre, la plataforma con la que iniciaste sesión, tu calificación, tu comentario y la fecha. Tu correo no se muestra. Tu cuenta y sesión se gestionan con Supabase, proveedor que guarda esos datos de acceso. Puedes cerrar sesión cuando quieras desde el mismo formulario de reseñas, y puedes revocar el acceso del sitio desde la configuración de tu cuenta de Discord o Google. Para pedir que se elimine tu reseña o tus datos, escribe a dinzadv@gmail.com. Las reseñas deben ser honestas y respetuosas: el Desarrollador puede eliminar las que sean ofensivas, falsas, spam o que incluyan datos personales.": "is allowed (one per account). By signing in you authorize the site to read your public name and your email from your Discord or Google account; we do not receive or see your password, which is only typed on the Discord or Google site. Your review publicly shows your name, the platform you signed in with, your rating, your comment and the date. Your email is not shown. Your account and session are managed with Supabase, the provider that stores that sign-in data. You can sign out at any time from the same review form, and you can revoke the site's access from your Discord or Google account settings. To request deletion of your review or your data, write to dinzadv@gmail.com. Reviews must be honest and respectful: the Developer may delete those that are offensive, false, spam or that include personal data.",
"15. Cambios, ley aplicable y contacto": "15. Changes, applicable law and contact",
"Estos términos pueden actualizarse y aplica la versión vigente al enviar tu pedido. Se rigen por las leyes de México. Para dudas, aclaraciones o garantías escribe a dinzadv@gmail.com.": "These terms may be updated and the version in force when you submit your order applies. They are governed by the laws of Mexico. For questions, clarifications or warranty claims write to dinzadv@gmail.com.",
"Política de cookies": "Cookie Policy",
"¿Qué son las cookies?": "What are cookies?",
"Son pequeños datos que tu navegador guarda para recordar información de una web. Esta página también usa el almacenamiento local del navegador, que funciona de forma parecida.": "They are small pieces of data your browser stores to remember information about a website. This page also uses the browser's local storage, which works in a similar way.",
"¿Qué guardamos?": "What do we store?",
"Tu decisión sobre las cookies, un identificador anónimo para contar los visitantes, en tu propio dispositivo los códigos de acceso a tus pedidos y, si inicias sesión para reseñar, los datos de tu sesión. No vendemos tus datos ni mostramos anuncios.": "Your cookie decision, an anonymous identifier to count visitors, the access codes to your orders on your own device and, if you sign in to leave a review, your session data. We do not sell your data or show ads.",
"Tus pedidos": "Your orders",
"El título, los detalles y el correo que escribes en un pedido, y el comprobante de pago que subas, se guardan de forma segura en la base de datos del sitio (Supabase) para que el Desarrollador pueda atenderte y generar tu factura. Tu navegador solo guarda el código y la clave de tus pedidos para que puedas verlos de nuevo. Si borras los datos del sitio en tu navegador, dejarás de ver tus pedidos desde ese dispositivo; escribe a Soporte si necesitas recuperarlos. La imagen del comprobante se elimina cuando se reemplaza, se rechaza o se borra el pedido.": "The title, details and email you enter in an order, and the payment proof you upload, are stored securely in the site's database (Supabase) so the Developer can assist you and generate your invoice. Your browser only stores the code and key of your orders so you can view them again. If you clear the site's data in your browser, you will stop seeing your orders from that device; write to Support if you need to recover them. The proof image is deleted when it is replaced, rejected or the order is deleted.",
"Pagos": "Payments",
"Los pagos se hacen externamente, por transferencia o depósito, en tu banco, tu app o un comercio. Esta web solo te proporciona los datos para transferir. No pide, procesa ni guarda datos bancarios ni de tarjetas, y no usa cookies de pago.": "Payments are made externally, by transfer or deposit, at your bank, your app or a store. This site only gives you the details to transfer. It does not ask for, process or store banking or card data, and does not use payment cookies.",
"Inicio de sesión con Discord o Google": "Sign-in with Discord or Google",
"Si decides reseñar, te redirigimos a Discord o Google para que inicies sesión allí. Recibimos tu nombre público y tu correo, y guardamos una sesión en tu navegador (almacenamiento local) para mantenerte conectado hasta que cierres sesión. Solo se publica tu nombre junto a tu reseña.": "If you decide to leave a review, we redirect you to Discord or Google so you can sign in there. We receive your public name and your email, and we store a session in your browser (local storage) to keep you signed in until you sign out. Only your name is published alongside your review.",
"Enlaces externos": "External links",
"Discord, TikTok, Ko-fi y las redes para compartir tienen sus propias cookies y políticas, que no controlamos.": "Discord, TikTok, Ko-fi and the sharing networks have their own cookies and policies, which we do not control.",
"Tu elección": "Your choice",
"Puedes cambiar tu decisión cuando quieras. Si rechazas las cookies, no podrás seguir usando la web.": "You can change your decision whenever you like. If you reject cookies, you will not be able to keep using the site.",
"Cambiar mi elección": "Change my choice",
"¿Aceptas las Cookies?": "Do you accept Cookies?",
"Esta web usa cookies y almacenamiento local para recordar tus preferencias, contar visitantes y guardar tus facturas en tu dispositivo. Si las rechazas, saldrás de la web.": "This site uses cookies and local storage to remember your preferences, count visitors and keep your invoices on your device. If you reject them, you will leave the site.",
"Leer más": "Read more",
"Rechazar": "Reject",
"Aceptar": "Accept",
"Has salido de la web": "You have left the site",
"Rechazaste las cookies, así que no puedes seguir aquí. Si cambias de opinión, puedes volver a decidir.": "You rejected cookies, so you cannot stay here. If you change your mind, you can decide again.",
"Volver a decidir": "Decide again",
"Nuevo pedido": "New order",
"Mandar": "Send",
"Confirmación": "Confirmation",
"Entrega": "Delivery",
"Foto de perfil de DinzaDV": "DinzaDV profile picture",
"Cuenta verificada": "Verified account",
"mano saludando": "waving hand",
"Volver": "Back",
"Enlace": "Link",
"Cerrar": "Close",
"Vista ampliada": "Enlarged view",
"Cuéntanos qué necesitas": "Tell us what you need",
"Correo electrónico": "Email address",
"Título del proyecto": "Project title",
"Detalles del proyecto": "Project details",
"Enviar pedido": "Submit order",
"Cancelar pedido": "Cancel order",
"tucorreo@ejemplo.com": "youremail@example.com",
"Ej. Espada de fuego para mi Add-On": "E.g. Fire sword for my Add-On",
"Describe lo que quieres: funciones, estilo, referencias, fechas…": "Describe what you want: features, style, references, dates…",
"Escribe un correo electrónico válido.": "Enter a valid email address.",
"Esperando aprobación": "Awaiting approval",
"Tu pedido fue enviado. Cuando lo aprueben podrás continuar con el pago.": "Your order was sent. Once it is approved you can continue with payment.",
"Código": "Code",
"Puedes cerrar esta ventana: tu pedido queda guardado en este dispositivo. Vuelve a abrir Comprar para ver cómo va.": "You can close this window: your order is saved on this device. Open Buy again to see how it is going.",
"Retomando tu pedido": "Resuming your order",
"Título": "Title",
"Detalles": "Details",
"Editar descripción": "Edit description",
"Puedes cambiar el título, los detalles o el correo hasta que envíes tu comprobante de pago.": "You can change the title, details or email until you send your payment proof.",
"Precio evaluado": "Evaluated price",
"Precio base": "Base price",
"Complejidad del pedido": "Order complexity",
"Total a pagar": "Total to pay",
"Tu país": "Your country",
"La conversión es aproximada; el pago debe llegar en MXN exactos.": "The conversion is approximate; the payment must arrive in exact MXN.",
"Tasas de cambio ·": "Exchange rates ·",
"Cupón de descuento": "Discount coupon",
"Aplicar": "Apply",
"Si tienes un cupón, escribe su código y toca Aplicar.": "If you have a coupon, enter its code and tap Apply.",
"Contactar con el Soporte": "Contact Support",
"Negociar Precio": "Negotiate Price",
"Transferencia a Nu": "Transfer to Nu",
"Titular": "Account holder",
"Concepto": "Reference",
"Monto exacto": "Exact amount",
"Los pagos se hacen fuera de esta web. Aquí solo te damos los datos para transferir.": "Payments are made outside this site. Here we only give you the details to transfer.",
"Dónde puedes pagar": "Where you can pay",
"Transferencia SPEI desde tu banco": "SPEI transfer from your bank",
"Sirve cualquier banco o cartera con SPEI, a cualquier hora.": "Any bank or wallet with SPEI works, at any time.",
"Depósito en efectivo en tiendas": "Cash deposit at stores",
"Pide a Soporte el código de depósito. Hasta $5,000 MXN por operación y el comercio puede cobrar comisión. Para montos mayores usa SPEI.": "Ask Support for the deposit code. Up to $5,000 MXN per transaction and the store may charge a fee. For larger amounts use SPEI.",
"Desde Estados Unidos": "From the United States",
"Desde Colombia y otros países": "From Colombia and other countries",
"Global66 (otros países) ↗": "Global66 (other countries) ↗",
"Teléfono (solo si te lo piden)": "Phone (only if asked)",
"Toca un servicio para pagar en su web. Envía a la CLABE y titular de arriba; deben llegar exactamente los pesos mexicanos (MXN) de tu pedido. Después sube aquí tu comprobante.": "Tap a service to pay on its website. Send to the CLABE and account holder above; exactly the Mexican pesos (MXN) of your order must arrive. Then upload your proof here.",
"Comprobante de pago": "Payment proof",
"Subir foto de comprobante": "Upload proof photo",
"Una captura o foto de tu transferencia o ticket": "A screenshot or photo of your transfer or receipt",
"Escribe tu cupón": "Enter your coupon",
"Dinos qué precio te parece justo y lo revisamos.": "Tell us what price seems fair to you and we will review it.",
"Enviar oferta": "Send offer",
"Ej. 300": "E.g. 300",
"Guardar cambios": "Save changes",
"Cancelar": "Cancel",
"El precio no cambia solo: si el cambio es grande, el desarrollador podría ajustarlo antes de que pagues.": "The price does not change on its own: if the change is large, the developer may adjust it before you pay.",
"Aplicado": "Applied",
"Precio asignado": "Assigned price",
"Revisando tu oferta…": "Reviewing your offer…",
"Primero se debe resolver la negociación del precio.": "The price negotiation must be resolved first.",
"No llegamos a ese precio, pero te proponemos:": "We could not reach that price, but we propose:",
"Precio negociado": "Negotiated price",
"El cupón no se combina con un precio negociado.": "The coupon cannot be combined with a negotiated price.",
"¡Oferta aceptada!": "Offer accepted!",
"No pudimos aceptar esa oferta": "We could not accept that offer",
"Intentar de nuevo": "Try again",
"Vuelve a subir tu comprobante": "Upload your proof again",
"No pudimos verificar tu comprobante o factura de pago. Sube de nuevo una foto o captura clara.": "We could not verify your payment proof or receipt. Upload a clear photo or screenshot again.",
"Tu pago no llegó": "Your payment did not arrive",
"Debes realizar el pago nuevamente o contactar con Soporte. Cuando pagues, sube aquí tu nuevo comprobante.": "You must make the payment again or contact Support. When you pay, upload your new proof here.",
"Ya enviaste tu pago, así que la descripción quedó fija. Si necesitas un cambio, escribe a Soporte.": "You already sent your payment, so the description is locked. If you need a change, write to Support.",
"Esperando la aprobación del pago": "Waiting for payment approval",
"Esto puede tardar unos minutos o unas horas": "This may take a few minutes or a few hours",
"Comprobante enviado": "Proof sent",
"El Desarrollador confirma tu pago manualmente. Puedes cerrar esta ventana y volver más tarde.": "The Developer confirms your payment manually. You can close this window and come back later.",
"Desarrollando tu proyecto…": "Developing your project…",
"Esta pantalla se completará cuando tu proyecto esté terminado.": "This screen will update when your project is finished.",
"Esta es la fecha estimada en la que recibirás tu proyecto.": "This is the estimated date you will receive your project.",
"Código del proyecto:": "Project code:",
"Pedido enviado": "Order sent",
"Pago aprobado": "Payment approved",
"Desarrollo en curso": "Development in progress",
"Entrega y factura": "Delivery and invoice",
"Tu proyecto tardará más de lo habitual": "Your project will take longer than usual",
"Tu proyecto va a tardar más de lo habitual. Seguimos trabajando en él y no necesitas hacer nada.": "Your project is going to take longer than usual. We keep working on it and you do not need to do anything.",
"Mas detalles": "More details",
"Nueva fecha por el retraso.": "New date due to the delay.",
"Desarrollo pospuesto": "Development postponed",
"¡Proyecto entregado!": "Project delivered!",
"Descargar proyecto": "Download project",
"Tipo": "Type",
"Proyecto": "Project",
"Pedido": "Order",
"Pago": "Payment",
"Complejidad": "Complexity",
"Gasto total": "Total spent",
"Dejar una reseña": "Leave a review",
"Nuevo Pedido": "New Order",
"Pedido rechazado": "Order rejected",
"Tu pedido fue rechazado.": "Your order was rejected.",
"Comisión cancelada": "Commission cancelled",
"Tu comisión fue cancelada. Se te devolverá tu dinero.": "Your commission was cancelled. Your money will be refunded.",
"Motivo": "Reason",
"Escribe a Soporte con tu código": "Write to Support with your code",
"para coordinar la devolución.": "to arrange the refund.",
"Cerrar sesión": "Sign out",
"Necesitas al menos una compra": "You need at least one purchase",
"Cuando tu pago sea aprobado podrás dejar tu reseña aquí.": "When your payment is approved you can leave your review here.",
"Compra:": "Purchase:",
"Toca las estrellas para calificar": "Tap the stars to rate",
"Tu comentario": "Your comment",
"Publicar reseña": "Post review",
"Calificación": "Rating",
"¿Cómo fue tu experiencia?": "How was your experience?",
"Regular": "Fair",
"Cuéntanos tu experiencia: escribe al menos 5 caracteres.": "Tell us about your experience: write at least 5 characters.",
"¡Gracias por tu reseña!": "Thanks for your review!",
"Solo se permite una reseña por persona.": "Only one review per person is allowed.",
"Idioma": "Language",
"Última actualización: 21 de diciembre de 2026": "Last updated: December 21, 2026",
"Ahora espera la aprobación del pedido.": "Now wait for your order to be approved.",
"¡Pedido enviado!": "Order sent!",
"¡Pedido aprobado!": "Order approved!",
"¡Pago aprobado!": "Payment approved!",
"¡Tu proyecto está listo!": "Your project is ready!",
"Aún no tienes facturas": "You have no invoices yet",
"Cuando termine tu primer proyecto aparecerá aquí con todos sus datos.": "When your first project is finished it will appear here with all its details.",
"Cargando tu pedido…": "Loading your order…",
"Enviando tu pedido…": "Sending your order…",
"Un momento, por favor.": "One moment, please.",
"Cuéntanos cómo te fue. Para reseñar necesitas haber hecho al menos una compra e iniciar sesión con Discord o Google.": "Tell us how it went. To leave a review you need at least one purchase and to sign in with Discord or Google.",
"Cuéntanos un poco más: mínimo 15 caracteres.": "Tell us a bit more: at least 15 characters.",
"Código de depósito": "Deposit code",
"Deja tu reseña": "Leave your review",
"Elige de 1 a 5 estrellas.": "Choose 1 to 5 stars.",
"Elige una imagen (JPG, PNG o similar).": "Choose an image (JPG, PNG or similar).",
"Escribe un cupón primero.": "Enter a coupon first.",
"Escribe un precio válido en pesos.": "Enter a valid price in pesos.",
"Escribe un título de al menos 3 letras.": "Enter a title of at least 3 letters.",
"Ese monto es igual o mayor al precio actual, así que lo dejamos como está.": "That amount is equal to or higher than the current price, so we left it as is.",
"El precio de tu pedido se actualizó": "Your order price was updated",
"Garantía vencida": "Warranty expired",
"La imagen pesa más de 10 MB.": "The image is larger than 10 MB.",
"Lista para enviar": "Ready to send",
"No pudimos leer bien la imagen. Sube una foto o captura más clara.": "We couldn't read the image well. Upload a clearer photo or screenshot.",
"No se cargó js/store.js. Revisa que la carpeta js/ esté completa.": "js/store.js did not load. Check that the js/ folder is complete.",
"No se pudieron cargar": "Could not load",
"Revisa tu conexión e inténtalo de nuevo.": "Check your connection and try again.",
"Sin conexión": "No connection",
"Tu comisión fue cancelada": "Your commission was cancelled",
"Tu proyecto sigue en desarrollo": "Your project is still in development",
"Ver más": "See more",
"Ver menos": "See less",
"Menos": "Less",
"Ya reseñaste todas tus compras.": "You have already reviewed all your purchases.",
"¡Copiado!": "Copied!",
"Copiado": "Copied",
"Reintentar": "Retry",
"Cambiar foto": "Change photo",
"Enviar comprobante": "Send proof",
"Vista previa del comprobante": "Proof preview",
"Muy mala": "Very bad",
"Mala": "Bad",
"Buena": "Good",
"Excelente": "Excellent",
"Puedes intentar una vez más.": "You can try once more.",
"Ya usaste tus intentos.": "You have used all your attempts.",
"Error del servidor. Inténtalo de nuevo.": "Server error. Please try again.",
"Inicia sesión con Discord o Google para reseñar.": "Sign in with Discord or Google to leave a review.",
"Necesitas una compra con el pago aprobado y haber iniciado sesión con Discord o Google.": "You need a purchase with an approved payment and to be signed in with Discord or Google.",
"No encontrado": "Not found",
"No se pudieron cargar las reseñas.": "Could not load the reviews.",
"No se pudo cargar el inicio de sesión. Recarga la página.": "Could not load sign-in. Reload the page.",
"No se pudo comprobar la reseña.": "Could not check the review.",
"No se pudo comprobar tu reseña.": "Could not check your review.",
"No se pudo conectar con la base de datos.": "Could not connect to the database.",
"No se pudo publicar tu reseña. Inténtalo de nuevo.": "Could not post your review. Please try again.",
"Proveedor no válido.": "Invalid provider.",
"Sin conexión. Revisa tu internet e inténtalo de nuevo.": "No connection. Check your internet and try again.",
"Ya dejaste tu reseña. Solo se permite una por persona.": "You already left your review. Only one per person is allowed.",
"Ya dejaste una reseña de esta compra.": "You already left a review for this purchase.",
"Acción no válida.": "Invalid action.",
"Contraseña incorrecta.": "Incorrect password.",
"Cupón no encontrado.": "Coupon not found.",
"Demasiados pedidos seguidos. Inténtalo más tarde.": "Too many orders in a row. Please try again later.",
"El pago aún no está aprobado.": "The payment is not approved yet.",
"Esa fecha no es válida.": "That date is not valid.",
"Ese cupón no es válido.": "That coupon is not valid.",
"Ese cupón ya alcanzó su límite de usos.": "That coupon has reached its usage limit.",
"Ese cupón ya venció.": "That coupon has expired.",
"Este pedido ya fue revisado.": "This order was already reviewed.",
"Este pedido ya no se puede cancelar.": "This order can no longer be cancelled.",
"Este pedido ya tiene un cupón aplicado.": "This order already has a coupon applied.",
"Inténtalo de nuevo.": "Please try again.",
"La imagen es demasiado pesada (máximo 4 MB).": "The image is too large (maximum 4 MB).",
"La imagen no es válida.": "The image is not valid.",
"La solicitud es demasiado grande.": "The request is too large.",
"Método no permitido": "Method not allowed",
"No hay un pago por revisar.": "There is no payment to review.",
"No hay una contraoferta pendiente.": "There is no pending counteroffer.",
"No hay una oferta pendiente.": "There is no pending offer.",
"No se pudo abrir el comprobante.": "Could not open the proof.",
"No se pudo crear el pedido. Inténtalo de nuevo.": "Could not create the order. Please try again.",
"No se pudo guardar la imagen. Inténtalo de nuevo.": "Could not save the image. Please try again.",
"Pedido no encontrado.": "Order not found.",
"Primero resuelve la negociación del cliente.": "Resolve the client's negotiation first.",
"Reseña no encontrada.": "Review not found.",
"Sesión no válida.": "Invalid session.",
"Sin comprobante.": "No proof.",
"Solicitud no válida.": "Invalid request.",
"Solo puedes cancelar un proyecto en curso.": "You can only cancel a project in progress.",
"Tipo de comisión no válido.": "Invalid commission type.",
"Todavía no puedes enviar el comprobante.": "You can't send the proof yet.",
"Todavía no puedes negociar el precio.": "You can't negotiate the price yet.",
"Todavía no puedes usar cupones.": "You can't use coupons yet.",
"Usa una imagen JPG, PNG, WebP o GIF.": "Use a JPG, PNG, WebP or GIF image.",
"Ya hay una oferta en curso.": "There is already an offer in progress.",
"Ya no puedes editar este pedido. Escribe a Soporte si necesitas un cambio.": "You can no longer edit this order. Write to Support if you need a change.",
"Ya no se puede cambiar el precio de este pedido.": "The price of this order can no longer be changed.",
"Ya se acordó un precio negociado con el cliente.": "A negotiated price was already agreed.",
"Hola, escribo por mi pedido": "Hello, I'm writing about my order",
"Mira el perfil de DinzaDV": "Check out DinzaDV's profile",
"Soporte - Pedido": "Support - Order",
"Mi comisión fue cancelada y quiero coordinar mi reembolso de": "My commission was cancelled and I want to arrange my refund of",
"Contactos": "Contacts",
"Cupón": "Coupon",
"Cuenta": "Account"
};
var NAMES={'Web':'Web','Add-On':'Add-On','Modelo 3D':'3D Model','Bot de Discord':'Discord Bot','Add-Ons':'Add-Ons','Bots De Discord':'Discord Bots','Bots de Discord':'Discord Bots'};
var ART={'de la Web':'Web','del Add-On':'Add-On','del Modelo 3D':'3D Model','del Bot de Discord':'Discord Bot'};
var COUNTRY={'México':'Mexico','Estados Unidos':'United States','Brasil':'Brazil','Canadá':'Canada','Rep. Dominicana':'Dominican Rep.','España':'Spain','Panamá':'Panama','Perú':'Peru','Reino Unido':'United Kingdom','Otro país (dólares)':'Other country (dollars)'};
var LV={'Alto':'High','Medio':'Medium','Bajo':'Low'};
var PROVN={'Discord':'Discord','Google':'Google'};
function nm(s){return NAMES[s]||s}
function pl(n,a,b){return Number(n)===1?a:b}
/* [regex, función] — para textos con datos variables */
var P=[
 [/^(.+) · ([A-Z]{3})$/,function(m){return(COUNTRY[m[1]]||m[1])+' · '+m[2]}],
 [/^(.+): (Alto|Medio|Bajo) \((\d+)%\)$/,function(m){return m[1]+': '+LV[m[2]]+' ('+m[3]+'%)'}],
 [/^Comisión de (Add-Ons|Web|Modelo 3D|Bots De Discord) · (DZ-.+)$/,function(m){return nm(m[1])+' Commission · '+m[2]}],
 [/^Comisión de (Add-Ons|Web|Modelo 3D|Bots De Discord)$/,function(m){return nm(m[1])+' Commission'}],
 [/^Descripción de tu (Web|Add-On|Modelo 3D|Bot de Discord)$/,function(m){return'Description of your '+nm(m[1])}],
 [/^Datos (de la Web|del Add-On|del Modelo 3D|del Bot de Discord)$/,function(m){return ART[m[1]]+' details'}],
 [/^Tu (Web|Add-On|Modelo 3D|Bot de Discord) está listo para descargar\.$/,function(m){return'Your '+nm(m[1])+' is ready to download.'}],
 [/^Fecha de entrega: (.+)$/,function(m){return'Delivery date: '+m[1]}],
 [/^Última actualización: (.+)$/,function(m){return'Last updated: '+m[1]}],
 [/^Pediste (.+)\. Te responderemos aquí mismo\.$/,function(m){return'You asked for '+m[1]+'. We will reply right here.'}],
 [/^Tu nuevo precio es (.+)\.$/,function(m){return'Your new price is '+m[1]+'.'}],
 [/^El precio se mantiene en (.+?)\. Puedes intentar una vez más\.$/,function(m){return'The price stays at '+m[1]+'. You can try once more.'}],
 [/^El precio se mantiene en (.+?)\. Ya usaste tus intentos\.$/,function(m){return'The price stays at '+m[1]+'. You have used all your attempts.'}],
 [/^Pago por (.+)$/,function(m){return'Payment of '+m[1]}],
 [/^Cupón aplicado: −(\d+)% de descuento\.$/,function(m){return'Coupon applied: −'+m[1]+'% off.'}],
 [/^Cupón (.+) \((.+)\)$/,function(m){return'Coupon '+m[1]+' ('+m[2]+')'}],
 [/^Reembolso: (.+)$/,function(m){return'Refund: '+m[1]}],
 [/^Proyecto pospuesto · \+(\d+) (día|días)$/,function(m){return'Project postponed · +'+m[1]+' '+pl(m[1],'day','days')}],
 [/^(\d+) Días de Garantía$/,function(m){return m[1]+'-Day Warranty'}],
 [/^hasta el (.+)$/,function(m){return'until '+m[1]}],
 [/^(\d+) (día|días) de garantía$/,function(m){return m[1]+' '+pl(m[1],'day','days')+' of warranty'}],
 [/^Factura (.+)$/,function(m){return'Invoice '+m[1]}],
 [/^(\d) estrellas?$/,function(m){return m[1]+' '+pl(m[1],'star','stars')}],
 [/^vía (Discord|Google)$/,function(m){return'via '+m[1]}],
 [/^Sesión con (Discord|Google)$/,function(m){return'Signed in with '+m[1]}],
 [/^Continuar con (Discord|Google)$/,function(m){return'Continue with '+m[1]}],
 [/^No se pudo iniciar sesión con (.+?)\.?( Inténtalo de nuevo\.)?$/,function(m){return'Could not sign in with '+m[1]+'.'+(m[2]?' Please try again.':'')}],
 [/^(\d+) días? de garantía$/,function(m){return m[1]+' day warranty'}],
 [/^Pedido (DZ-[A-Z0-9-]+)$/,function(m){return'Order '+m[1]}]
];
function norm(s){return s.replace(/\s+/g,' ').trim()}
var cache={};
function tr(s){
  var k=norm(s);if(!k)return null;
  if(cache[k]!==undefined)return cache[k];
  var r=null;
  if(Object.prototype.hasOwnProperty.call(D,k))r=D[k];
  else for(var i=0;i<P.length;i++){var m=P[i][0].exec(k);if(m){r=P[i][1](m);break}}
  cache[k]=r;return r;
}
function t(s){
  if(lang!=='en'||s==null)return s;
  var r=tr(String(s));return r==null?s:r;
}
/* ---- DOM ---- */
var ATTRS=['placeholder','aria-label','title','alt'];
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:0};
function doText(n){
  var v=n.nodeValue;if(!v||!/\S/.test(v))return;
  var r=tr(v);if(r==null||r===norm(v))return;
  var a=v.match(/^\s*/)[0],b=v.match(/\s*$/)[0];
  n.nodeValue=a+r+b;
}
function doEl(e){
  if(e.nodeType!==1)return;
  if(e.hasAttribute&&e.hasAttribute('data-noi18n'))return;
  for(var i=0;i<ATTRS.length;i++){
    var a=ATTRS[i];if(e.hasAttribute(a)){var v=e.getAttribute(a),r=tr(v);if(r!=null&&r!==v)e.setAttribute(a,r)}
  }
}
function walk(root){
  if(!root)return;
  if(root.nodeType===3){if(root.parentNode&&!SKIP[root.parentNode.nodeName])doText(root);return}
  if(root.nodeType!==1)return;
  if(root.hasAttribute&&root.hasAttribute('data-noi18n'))return;
  doEl(root);
  if(SKIP[root.nodeName])return;
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(n.nodeType===1){if(n.hasAttribute('data-noi18n'))return NodeFilter.FILTER_REJECT;if(SKIP[n.nodeName]){doEl(n);return NodeFilter.FILTER_REJECT}return NodeFilter.FILTER_ACCEPT}
    return NodeFilter.FILTER_ACCEPT}});
  var n;while((n=tw.nextNode())){if(n.nodeType===3)doText(n);else doEl(n)}
}
var mo=null;
function start(){
  if(lang!=='en')return;
  var go=function(){
    walk(document.body);
    document.title=t(document.title);
    mo=new MutationObserver(function(list){
      mo.disconnect();
      try{list.forEach(function(m){
        if(m.type==='childList')m.addedNodes.forEach(walk);
        else if(m.type==='characterData'){if(!SKIP[m.target.parentNode&&m.target.parentNode.nodeName])doText(m.target)}
        else if(m.type==='attributes')doEl(m.target);
      })}finally{mo.observe(document.body,cfg)}
    });
    mo.observe(document.body,cfg);
  };
  var cfg={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS};
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
}
function setLang(l){
  if(l!=='en'&&l!=='es')return;
  try{localStorage.setItem(KEY,l)}catch(e){}
  location.reload();
}
window.I18N={lang:lang,loc:loc,t:t,setLang:setLang,toggle:function(){setLang(lang==='en'?'es':'en')},detect:detect};
window.t=t;
start();
})();
