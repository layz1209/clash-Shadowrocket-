// Define main function (script entry)

function main(config, profileName) {
  var rules = Array.isArray(config.rules) ? config.rules.slice() : [];
  var extraDirect = [
    "GEOSITE,cn,DIRECT",
    "DOMAIN-SUFFIX,snssdk.com,DIRECT",
    "DOMAIN-SUFFIX,baidustatic.com,DIRECT"
  ];
  var filtered = [];
  for (var i = 0; i < rules.length; i++) {
    if (extraDirect.indexOf(rules[i]) === -1) {
      filtered.push(rules[i]);
    }
  }
  var insertAt = -1;
  for (var j = 0; j < filtered.length; j++) {
    if (filtered[j] === "GEOIP,CN,DIRECT") {
      insertAt = j;
      break;
    }
  }
  if (insertAt === -1) {
    for (var k = 0; k < filtered.length; k++) {
      if (typeof filtered[k] === "string" && filtered[k].indexOf("MATCH,") === 0) {
        insertAt = k;
        break;
      }
    }
  }
  if (insertAt === -1) {
    insertAt = filtered.length;
  }
  filtered.splice.apply(filtered, [insertAt, 0].concat(extraDirect));
  config.rules = filtered;
  return config;
}
