class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
  }
}

const genesisBlock = new Block(0, "10/12/2026", "Genesis Block", "0");
console.log(genesisBlock);
class Blockchain {
  constructor() {
    this.chain = [genesisBlock];
  }
}
getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(newBlock) {
    newBlock.previousHash =
      this.getLatestBlock().previousHash;
    this.chain.push(newBlock);
  }
