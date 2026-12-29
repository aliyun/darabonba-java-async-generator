/* eslint-disable max-len */
'use strict';

const path = require('path');
const fs = require('fs');
const assert = require('assert');
const { execFileSync } = require('child_process');

const DSL = require('@darabonba/parser');

let Generator = require('../lib/generator');

function check(mainFilePath, outputDir, expectedPath, testPath = 'src/main/java/com/aliyun/oss20190517/DefaultAsyncClient.java', options = {}) {
  const java =  options.java || {
    package: 'com.aliyun.test',
    clientName: 'Client',
    modelDirName: 'models'
  };
  const generator = new Generator({
    outputDir,
    baseClient: 'com.aliyun.test.Client',
    package: 'com.aliyun.test',
    ...java,
    ...options
  });

  const dsl = fs.readFileSync(mainFilePath, 'utf8');
  const ast = DSL.parse(dsl, mainFilePath);
  generator.visit(ast);
  const clientPath = path.join(outputDir, testPath);
  const expected = fs.readFileSync(expectedPath, 'utf8');
  assert.deepStrictEqual(fs.readFileSync(clientPath, 'utf8'), expected);
}

describe('new Generator', function () {
  it('must pass in outputDir', function () {
    assert.throws(function () {
      new Generator({});
    }, function (err) {
      assert.deepStrictEqual(err.message,
        '`option.outputDir` should not empty');
      return true;
    });
  });

  it('annotation should ok', function () {
    const outputDir = path.join(__dirname, 'output/annotation');
    const mainFilePath = path.join(__dirname, 'fixtures/annotation/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/annotation/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/annotation/DefaultAsyncClient.java'), 'src/main/java/com/aliyun/DefaultAsyncClient.java', {
      pkgDir: path.join(__dirname, 'fixtures/annotation'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/annotation/Test1.java'), 'src/main/java/com/aliyun/models/Test1.java', {
      pkgDir: path.join(__dirname, 'fixtures/annotation'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/annotation/Test2.java'), 'src/main/java/com/aliyun/models/Test2.java', {
      pkgDir: path.join(__dirname, 'fixtures/annotation'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/annotation/Test3.java'), 'src/main/java/com/aliyun/models/Test3.java', {
      pkgDir: path.join(__dirname, 'fixtures/annotation'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/annotation/Test4.java'), 'src/main/java/com/aliyun/models/Test4.java', {
      pkgDir: path.join(__dirname, 'fixtures/annotation'),
      ...pkg
    });
  });

  it('function should ok', function () {
    const outputDir = path.join(__dirname, 'output/function');
    const mainFilePath = path.join(__dirname, 'fixtures/function/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/function/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/function/DefaultAsyncClient.java'), 'src/main/java/com/aliyun/oss20190517/DefaultAsyncClient.java', {
      pkgDir: path.join(__dirname, 'fixtures/function'),
      baseClient: 'com.aliyun.oss20190517.AsyncClient',
      package: 'com.aliyun.oss20190517',
      ...pkg
    });
  });

  it('model should ok', function () {
    const outputDir = path.join(__dirname, 'output/model');
    const mainFilePath = path.join(__dirname, 'fixtures/model/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/model/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/model/SelectObjectRequest.java'), 'src/main/java/com/aliyun/test/models/SelectObjectRequest.java', {
      pkgDir: path.join(__dirname, 'fixtures/model'),
      baseClient: 'com.aliyun.test.Client',
      package: 'com.aliyun.test',
      ...pkg
    });
  });

  it('enum should ok', function () {
    const outputDir = path.join(__dirname, 'output/enum');
    const mainFilePath = path.join(__dirname, 'fixtures/enum/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/enum/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/enum/Integer.java'), 'src/main/java/com/aliyun/test/models/Integer.java', {
      pkgDir: path.join(__dirname, 'fixtures/enum'),
      baseClient: 'com.aliyun.test.Client',
      package: 'com.aliyun.test',
      ...pkg
    });
  });

  it('main should ok', function () {
    const outputDir = path.join(__dirname, 'output/main');
    const mainFilePath = path.join(__dirname, 'fixtures/main/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/main/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/main/Client.java'), 'src/main/java/com/aliyun/main/Client.java', {
      pkgDir: path.join(__dirname, 'fixtures/main'),
      package: 'com.aliyun.main',
      ...pkg
    });
  });

  it('builder should ok', function () {
    const outputDir = path.join(__dirname, 'output/builder');
    const mainFilePath = path.join(__dirname, 'fixtures/builder/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/builder/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/builder/DefaultAsyncClient.java'), 'src/main/java/com/aliyun/DefaultAsyncClient.java', {
      pkgDir: path.join(__dirname, 'fixtures/builder'),
      exec: true,
      ...pkg
    });
  });

  it('complex should ok', function () {
    const outputDir = path.join(__dirname, 'output/complex');
    const mainFilePath = path.join(__dirname, 'fixtures/complex/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/complex/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/complex/NameTest.java'), 'src/main/java/com/aliyun/NameTest.java', {
      pkgDir: path.join(__dirname, 'fixtures/complex'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/complex/ComplexRequest.java'), 'src/main/java/com/aliyun/models/ComplexRequest.java', {
      pkgDir: path.join(__dirname, 'fixtures/complex'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/complex/ImplementsTest.java'), 'src/main/java/com/aliyun/ImplementsTest.java', {
      pkgDir: path.join(__dirname, 'fixtures/complex'),
      ...pkg
    });
  });

  it('iterator should ok', function () {
    const outputDir = path.join(__dirname, 'output/iterator');
    const mainFilePath = path.join(__dirname, 'fixtures/iterator/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/iterator/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/iterator/DefaultAsyncClient.java'), 'src/main/java/com/aliyun/DefaultAsyncClient.java', {
      pkgDir: path.join(__dirname, 'fixtures/iterator'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/iterator/AsyncClient.java'), 'src/main/java/com/aliyun/AsyncClient.java', {
      pkgDir: path.join(__dirname, 'fixtures/iterator'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/iterator/ChatResponseBodyIterator.java'), 'src/main/java/com/aliyun/models/ChatResponseBodyIterator.java', {
      pkgDir: path.join(__dirname, 'fixtures/iterator'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/iterator/ChatStringResponseBodyIterator.java'), 'src/main/java/com/aliyun/models/ChatStringResponseBodyIterator.java', {
      pkgDir: path.join(__dirname, 'fixtures/iterator'),
      ...pkg
    });
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/iterator/ChatAnyResponseBodyIterator.java'), 'src/main/java/com/aliyun/models/ChatAnyResponseBodyIterator.java', {
      pkgDir: path.join(__dirname, 'fixtures/iterator'),
      ...pkg
    });
  });

  it('nested Request submodel should not shadow gateway Request', function () {
    const outputDir = path.join(__dirname, 'output/request-shadow');
    const mainFilePath = path.join(__dirname, 'fixtures/request-shadow/main.dara');
    const pkgContent = fs.readFileSync(path.join(__dirname, 'fixtures/request-shadow/Darafile'), 'utf8');
    const pkg = JSON.parse(pkgContent);
    check(mainFilePath, outputDir, path.join(__dirname, 'fixtures/request-shadow/ListCateContentRequest.java'), 'src/main/java/com/aliyun/test/models/ListCateContentRequest.java', {
      pkgDir: path.join(__dirname, 'fixtures/request-shadow'),
      baseClient: 'com.aliyun.test.AsyncClient',
      package: 'com.aliyun.test',
      ...pkg
    });
  });

  it('should use the final package version without linking new core fields', async function () {
    const outputDir = path.join(__dirname, 'output/product-version');
    const mainFilePath = path.join(__dirname, 'fixtures/iterator/main.dara');
    const fixtureDir = path.join(__dirname, 'fixtures/iterator');
    const pkg = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'Darafile'), 'utf8'));
    pkg.releases.java = 'com.aliyun:alibabacloud-test:1.2.3';
    pkg.java.packageInfo.groupId = 'com.aliyun';
    pkg.java.packageInfo.artifactId = 'alibabacloud-test';
    pkg.java.packageInfo.version = '9.9.9';
    check(mainFilePath, outputDir, path.join(fixtureDir, 'DefaultAsyncClient.java'), 'src/main/java/com/aliyun/DefaultAsyncClient.java', {
      pkgDir: fixtureDir,
      ...pkg
    });
    const builderPath = path.join(outputDir, 'src/main/java/com/aliyun/DefaultAsyncClientBuilder.java');
    await new Promise(resolve => setImmediate(resolve));
    const builder = fs.readFileSync(builderPath, 'utf8');
    assert.strictEqual(builder, fs.readFileSync(path.join(fixtureDir, 'DefaultAsyncClientBuilder.java'), 'utf8'));
    assert.ok(!builder.includes('darabonba.core.internal.AttributeKey'));
    assert.ok(!builder.includes('alibabacloud-async-pv/'));
    assert.ok(!builder.includes('Class.forName'));
    assert.ok(!builder.includes('JarURLConnection'));
    assert.ok(builder.includes('return new DefaultAsyncClient(super.applyClientConfiguration());'));
    assert.ok(fs.readFileSync(path.join(outputDir, 'pom.xml'), 'utf8').includes('<version>9.9.9</version>'));
    assert.strictEqual(fs.readFileSync(path.join(outputDir, 'pom.xml'), 'utf8'),
      fs.readFileSync(path.join(fixtureDir, 'product-version.pom.xml'), 'utf8'));
    const metadata = path.join(outputDir, 'src/main/resources/com/aliyun/sdk-ua/DefaultAsyncClientBuilder.properties');
    assert.strictEqual(fs.readFileSync(metadata, 'utf8'),
      fs.readFileSync(path.join(fixtureDir, 'src/main/resources/com/aliyun/sdk-ua/DefaultAsyncClientBuilder.properties'), 'utf8'));
    assert.strictEqual(fs.readFileSync(metadata, 'utf8'), 'sdk.project.version=${project.version}\n');
  });

  it('should package the resolved Maven version and preserve unfiltered customer resources', async function () {
    this.timeout(180000);
    const outputDir = path.join(__dirname, 'output/product-version-revision');
    const fixtureDir = path.join(__dirname, 'fixtures/iterator');
    const pkg = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'Darafile'), 'utf8'));
    Object.assign(pkg.java.packageInfo, { groupId: 'com.aliyun', artifactId: 'alibabacloud-test', version: '${revision}' });
    check(path.join(fixtureDir, 'main.dara'), outputDir, path.join(fixtureDir, 'DefaultAsyncClient.java'),
      'src/main/java/com/aliyun/DefaultAsyncClient.java', { pkgDir: fixtureDir, ...pkg });
    await new Promise(resolve => setImmediate(resolve));
    fs.mkdirSync(path.join(outputDir, 'src/main/resources'), { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'src/main/resources/customer.properties'), 'literal=${project.version}');
    const sibling = 'com/aliyun/sdk-ua/OtherBuilder.properties';
    fs.writeFileSync(path.join(outputDir, 'src/main/resources', sibling), 'literal=${project.version}');
    const classes = path.join(outputDir, 'target/classes');
    for (const revision of ['3.2.1', '3.2.2-SNAPSHOT']) {
      execFileSync('mvn', ['-q', '-Drevision=' + revision, 'process-resources'], { cwd: outputDir, stdio: 'inherit' });
      assert.strictEqual(fs.readFileSync(path.join(classes, 'com/aliyun/sdk-ua/DefaultAsyncClientBuilder.properties'), 'utf8').trim(),
        'sdk.project.version=' + revision);
      for (const file of ['customer.properties', sibling]) {
        assert.strictEqual(fs.readFileSync(path.join(classes, file), 'utf8'), 'literal=${project.version}');
      }
    }
  });

  ['Package', 'ClientConfiguration'].forEach(className => {
    it('should keep UA metadata independent of the product class named ' + className, function () {
      const outputDir = path.join(__dirname, 'output/version-' + className);
      const pkgDir = path.join(__dirname, 'fixtures/iterator');
      const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, 'Darafile'), 'utf8'));
      const main = path.join(pkgDir, 'client-option.dara');
      const java = { ...pkg.java, className, package: 'com.aliyun.sdk.service.sample' };
      delete java.implements;
      const generator = new Generator({ outputDir, pkgDir, ...pkg, java });
      generator.visit(DSL.parse(fs.readFileSync(main, 'utf8'), main));
      const base = 'com/aliyun/sdk/service/sample/';
      const src = fs.readFileSync(path.join(outputDir, 'src/main/java', base, className + 'Builder.java'), 'utf8');
      assert.strictEqual(src, fs.readFileSync(path.join(pkgDir, className + 'Builder.java'), 'utf8'));
      assert.ok(!src.includes('import darabonba.core.client.ClientConfiguration;'));
      assert.ok(!src.includes('getPackage('));
      assert.ok(fs.existsSync(path.join(outputDir, 'src/main/resources', base, 'sdk-ua', className + 'Builder.properties')));
    });
  });

  it('should compile ClientOption and default product class names without core type capture', async function () {
    this.timeout(240000);
    const mainFilePath = path.join(__dirname, 'fixtures/iterator/client-option.dara');
    const fixtureDir = path.join(__dirname, 'fixtures/iterator');
    const pkg = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'Darafile'), 'utf8'));
    const dsl = fs.readFileSync(mainFilePath, 'utf8');
    const generate = (className, artifactId) => {
      const outputDir = path.join(__dirname, `output/${artifactId}`);
      const java = {
        ...pkg.java,
        className,
        packageInfo: {
          ...pkg.java.packageInfo,
          groupId: 'com.aliyun',
          artifactId,
          version: '1.0.0'
        }
      };
      if (className === 'ClientOption') {
        delete java.implements;
      }
      const generator = new Generator({ outputDir, pkgDir: fixtureDir, ...pkg, java });
      generator.visit(DSL.parse(dsl, mainFilePath));
      return outputDir;
    };

    const defaultOutputDir = generate('DefaultAsyncClient', 'default-client-name-regression');
    const collisionOutputDir = generate('ClientOption', 'client-option-name-regression');
    await new Promise(resolve => setImmediate(resolve));
    const defaultBuilder = fs.readFileSync(path.join(defaultOutputDir,
      'src/main/java/com/aliyun/DefaultAsyncClientBuilder.java'), 'utf8');
    assert.ok(defaultBuilder.includes('extends BaseClientBuilder<DefaultAsyncClientBuilder, AsyncClient>'));
    assert.strictEqual(defaultBuilder, fs.readFileSync(path.join(fixtureDir, 'DefaultAsyncClientBuilder.java'), 'utf8'));
    assert.ok(defaultBuilder.includes('protected final AsyncClient buildClient()'));
    assert.ok(defaultBuilder.includes('return new DefaultAsyncClient(super.applyClientConfiguration());'));

    const builder = fs.readFileSync(path.join(collisionOutputDir,
      'src/main/java/com/aliyun/ClientOptionBuilder.java'), 'utf8');
    assert.ok(!builder.includes('import darabonba.core.client.ClientOption;'));
    assert.strictEqual(builder, fs.readFileSync(path.join(fixtureDir, 'ClientOptionBuilder.java'), 'utf8'));
    assert.ok(builder.includes('extends BaseClientBuilder<ClientOptionBuilder, ClientOption>'));
    assert.ok(builder.includes('protected final ClientOption buildClient()'));
    assert.ok(builder.includes('return new ClientOption(super.applyClientConfiguration());'));
    assert.ok(!builder.includes('option(ClientOption.'));

    [defaultOutputDir, collisionOutputDir].forEach((outputDir, index) => {
      execFileSync('mvn', ['-q', '-DskipTests', '-Dgpg.skip', 'package'], {
        cwd: outputDir,
        stdio: 'inherit'
      });
      const className = index === 0 ? 'DefaultAsyncClient' : 'ClientOption';
      const resource = path.join(outputDir, 'target/classes/com/aliyun/sdk-ua', className + 'Builder.properties');
      assert.strictEqual(fs.readFileSync(resource, 'utf8').trim(), 'sdk.project.version=1.0.0');
      const artifactId = path.basename(outputDir);
      assert.ok(fs.existsSync(path.join(outputDir, `target/${artifactId}-1.0.0.jar`)));
    });
  });

});
