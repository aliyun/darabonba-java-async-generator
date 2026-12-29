// This file is auto-generated, don't edit it. Thanks.
package com.aliyun.sdk.service.sample;

import com.aliyun.sdk.gateway.pop.BaseClientBuilder;

public final class PackageBuilder extends BaseClientBuilder<PackageBuilder, Package> {

    @Override
    protected String serviceName() {
        return "test";
    }

    @Override
    protected final Package buildClient() {
        return new Package(super.applyClientConfiguration());
    }

}
