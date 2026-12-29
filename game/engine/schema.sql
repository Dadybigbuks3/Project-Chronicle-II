CREATE TABLE IF NOT EXISTS devices(id TEXT PRIMARY KEY, tier TEXT NOT NULL CHECK (tier IN ('qa','live')), added INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS nonces(device TEXT, nonce TEXT, issued INTEGER, PRIMARY KEY(device,nonce));
CREATE INDEX IF NOT EXISTS nonce_time ON nonces(issued);
CREATE TABLE IF NOT EXISTS books(tier TEXT,id TEXT,name TEXT NOT NULL,rev INTEGER NOT NULL,payload TEXT NOT NULL,backed INTEGER DEFAULT -1,updated INTEGER,PRIMARY KEY(tier,id));
CREATE TABLE IF NOT EXISTS receipts(tier TEXT,id TEXT,turn TEXT,rev INTEGER NOT NULL,digest TEXT NOT NULL,PRIMARY KEY(tier,id,turn), UNIQUE(tier,id,rev));
CREATE TABLE IF NOT EXISTS jobs(tier TEXT,id TEXT,rev INTEGER,label TEXT,payload TEXT,state TEXT NOT NULL DEFAULT 'pending',attempts INTEGER DEFAULT 0,lease INTEGER DEFAULT 0,stamp TEXT,last_error TEXT,commit_id TEXT,verified INTEGER,PRIMARY KEY(tier,id,rev));
CREATE INDEX IF NOT EXISTS jobs_due ON jobs(state,lease);
