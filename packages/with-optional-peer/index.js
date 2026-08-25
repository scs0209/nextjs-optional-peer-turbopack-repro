function unused() {
  require('foo')
}

function hello() {
  return 'world'
}

module.exports = { hello, unused }
