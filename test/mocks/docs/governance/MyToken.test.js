import { network } from 'hardhat';
import { expect } from 'chai';

const {
  ethers,
  networkHelpers: { loadFixture },
} = await network.create();

async function fixture() {
  const [deployer, other] = await ethers.getSigners();
  const token = await ethers.deployContract('MyToken');
  return { deployer, other, token };
}

describe('MyToken (governance guide example)', function () {
  beforeEach(async function () {
    Object.assign(this, await loadFixture(fixture));
  });

  it('mints the initial supply to the deployer', async function () {
    const supply = ethers.parseEther('1000000');
    await expect(this.token.totalSupply()).to.eventually.equal(supply);
    await expect(this.token.balanceOf(this.deployer)).to.eventually.equal(supply);
  });

  it('grants voting power once the deployer delegates', async function () {
    await expect(this.token.getVotes(this.deployer)).to.eventually.equal(0n);
    await this.token.connect(this.deployer).delegate(this.deployer);
    await expect(this.token.getVotes(this.deployer)).to.eventually.equal(await this.token.totalSupply());
  });
});
