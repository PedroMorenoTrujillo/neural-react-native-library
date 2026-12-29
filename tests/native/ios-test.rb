require 'xcodeproj'
project = Xcodeproj::Project.new('Parity.xcodeproj')
target = project.new_target(:ui_test_bundle, 'ParityTests', :ios, '16.0')
target.add_file_references([project.main_group.new_file('../tests/native/ParityTests.swift')])
target.build_configurations.each do |config|
  config.build_settings.update(
    'SWIFT_VERSION' => '5.0', 'GENERATE_INFOPLIST_FILE' => 'YES',
    'PRODUCT_BUNDLE_IDENTIFIER' => 'dev.neural.parity.tests'
  )
end
project.save
scheme = Xcodeproj::XCScheme.new
scheme.add_build_target(target)
scheme.add_test_target(target)
scheme.save_as(project.path, 'ParityTests')
