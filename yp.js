
[rewrite_local]
^https?:\/\/yopu\.co\/api\/user\/info url script-response-body https://raw.githubusercontent.com/chxm1023/Rewrite/main/youpume.js

[mitm]
hostname = yopu.co

*************************************/


var body = JSON.parse($response.body);

var now = new Date();

now.setMonth(now.getMonth() + 1);

var adsDisabledTill = now.getTime();

body.level = 1;
body.isMember = true;
body.adsDisabled = true;
body.adsDisabledTill = adsDisabledTill;

$done({ body: JSON.stringify(body) });
