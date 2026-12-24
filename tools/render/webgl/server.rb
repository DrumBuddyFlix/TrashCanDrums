# Kleiner Speicher-Server für gen.html: ruby server.rb [Port] [Zielordner], dann http://localhost:8011/tools/render/webgl/gen.html
require 'webrick'
root=File.expand_path('../../..',__dir__); out=File.expand_path(ARGV[1]||File.join(root,'assets'))
s=WEBrick::HTTPServer.new(Port:(ARGV[0]||8011).to_i,BindAddress:'127.0.0.1',DocumentRoot:root,AccessLog:[])
s.mount_proc('/save'){|q,r| n=q.query_string.to_s; if q.request_method=='POST'&&n=~/\A[a-z0-9]+\.(webp|jpg|png)\z/i then File.binwrite(File.join(out,n),q.body); r.body="ok #{q.body.bytesize}" else r.status=400 end}
trap('INT'){s.shutdown}; trap('TERM'){s.shutdown}; s.start
